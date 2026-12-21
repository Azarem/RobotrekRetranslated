import { useState, useRef } from 'react';
import { ChunkFile, DbFileType } from '@gaialabs/core';
import { readZip } from './unzip';
import './FolderPicker.css';

/** A file from the chosen folder or from inside the chosen .zip. */
interface SourceFile {
  name: string;
  size: number;
  text(): Promise<string>;
  bytes(): Promise<Uint8Array>;
}

const fromFile = (file: File): SourceFile => ({
  name: file.name,
  size: file.size,
  text: () => file.text(),
  bytes: async () => new Uint8Array(await file.arrayBuffer()),
});

interface FolderPickerProps {
  onFilesLoaded: (files: ChunkFile[]) => void;
  onUnshiftChanged: (before: boolean) => void;
  onError: (error: string) => void;
  fileTypes: Record<string, Partial<DbFileType>>;
}

export function FolderPicker({ onFilesLoaded, onError, onUnshiftChanged, fileTypes }: FolderPickerProps) {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [asmFiles, setAsmFiles] = useState<ChunkFile[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);
  const zipInputRef = useRef<HTMLInputElement>(null);

  const handleFolderSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      handleClearFolder();
      return;
    }
    // Get the base folder name from the first file
    const baseFolderName = files[0].webkitRelativePath?.split('/')[0] || 'selected-folder';
    await loadFiles(baseFolderName, async () => Array.from(files).map(fromFile));
  };

  /** A .zip works like a folder: every file inside it, in any subfolder, is considered. */
  const handleZipSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const zip = event.target.files?.[0];
    event.target.value = '';
    if (!zip) return;
    if (folderInputRef.current) folderInputRef.current.value = '';
    await loadFiles(zip.name, async () => readZip(zip));
  };

  const loadFiles = async (label: string, list: () => Promise<SourceFile[]>) => {
    setIsScanning(true);
    setScanError(null);

    try {
      setSelectedFolder(label);
      const files = await list();

      const fileExtLookup = Object.entries(fileTypes).reduce((acc, [_, value]) => {
        if(value.extension) acc[value.extension] = value;
        return acc;
      }, {} as Record<string, Partial<DbFileType>>);

      // Filter for .asm files (case-insensitive)
      const chunkFiles = await Promise.all(Array.from(files).map(async (file) => {
        const extId = file.name.indexOf('.');
        if(extId < 1) return null; //Ignore files without an extension

        const name = file.name.substring(0, extId);
        const extension = file.name.substring(extId + 1);

        const type = fileExtLookup[extension];
        if(!type) return null;

        const chunkFile: ChunkFile = new ChunkFile(type as DbFileType, name, file.size, 0);
        chunkFile.compressed = type.compressed;

        if(type.isBlock || type.isPatch || type.struct) {
          chunkFile.textData = await file.text();
        } else {
          chunkFile.rawData = await file.bytes();
        }

        return chunkFile;
      }));

      const resolvedChunkFiles = chunkFiles.filter(file => !!file);

      if (resolvedChunkFiles.length === 0) {
        setScanError(`No valid files found in "${label}"`);
        setAsmFiles([]);
        onFilesLoaded([]);
        return;
      }

      setAsmFiles(resolvedChunkFiles);
      onFilesLoaded(resolvedChunkFiles);

      // language.json describes a language pack for the module list; it is expected and not part of the build.
      const skipped = chunkFiles.filter((f, i) => !f && files[i].name !== 'language.json').length;
      if (skipped > 0) {
        setScanError(`Warning: ${skipped} file${skipped !== 1 ? 's' : ''} could not be used (unknown file type)`);
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred while reading the files';
      setScanError(errorMessage);
      onError(errorMessage);
      setAsmFiles([]);
      onFilesLoaded([]);
    } finally {
      setIsScanning(false);
    }
  };

  const handleClearFolder = () => {
    setSelectedFolder(null);
    setAsmFiles([]);
    setScanError(null);
    onFilesLoaded([]);
    
    // Reset the file inputs
    if (folderInputRef.current) folderInputRef.current.value = '';
    if (zipInputRef.current) zipInputRef.current.value = '';
  };

  const handleChangeUnshift = (event: React.ChangeEvent<HTMLInputElement>) => {
    if(onUnshiftChanged) onUnshiftChanged(event.target.checked);
  };

  const handleButtonClick = () => {
    folderInputRef.current?.click();
  };

  return (
    <div className="folder-picker">
      <h3>📁 Folder Selection</h3>
      <p className="picker-description">
        Select a folder, or a .zip file, containing .asm files to include in your ROM build.
        All .asm files found in it and its subdirectories will be processed. A language pack
        downloaded from <a href="https://translate.gaia.studio" target="_blank" rel="noreferrer">Gaia Translate</a> works
        as is, so you can try the latest text before it is published.
      </p>

      <div className="folder-input-container">
        <input
          ref={folderInputRef}
          type="file"
          onChange={handleFolderSelect}
          className="folder-input"
          id="folder-input"
          {...{ webkitdirectory: "", directory: "" }}
        />
        <input
          ref={zipInputRef}
          type="file"
          accept=".zip,application/zip,application/x-zip-compressed"
          onChange={handleZipSelect}
          className="folder-input"
          id="zip-input"
        />
        <button onClick={handleButtonClick} className="folder-input-label">
          {selectedFolder ? `${selectedFolder.toLowerCase().endsWith('.zip') ? '🗜️' : '📁'} ${selectedFolder}` : 'Choose Folder...'}
        </button>
        {!selectedFolder && (
          <button onClick={() => zipInputRef.current?.click()} className="folder-input-label">
            Choose .zip...
          </button>
        )}
        {selectedFolder && (
          <button onClick={handleClearFolder} className="clear-button">
            Clear
          </button>
        )}
      </div>

      {isScanning && (
        <div className="scanning-status">
          <div className="loading-spinner"></div>
          <span>Scanning for .asm files...</span>
        </div>
      )}

      {scanError && (
        <div className="scan-error">
          <span className="error-icon">⚠️</span>
          <span>{scanError}</span>
        </div>
      )}

      {selectedFolder && !isScanning && (
        <div className="folder-status">
          <div className="status-info">
            <span>
              Found {asmFiles.length} file{asmFiles.length !== 1 ? 's' : ''}
              {selectedFolder && ` in "${selectedFolder}"`}
            </span>
          </div>

          {asmFiles.length > 0 && (
            <>
              <div className="status-info">
                <label htmlFor="insertBeforeModules">Insert before modules</label>
                <input type="checkbox" id="insertBeforeModules" onChange={handleChangeUnshift} />
              </div>
              <div className="file-list">
                <details>
                  <summary>View discovered files ({asmFiles.length})</summary>
                  <ul className="file-list-items">
                    {asmFiles.map((file, index) => (
                      <li key={index} className="file-item">
                        <span className="file-name">{file.name}</span>
                        <span className="file-type">{file.type.name}</span>
                        <span className="file-size">
                          {file.textData ? `${file.textData.length} chars` : 'Empty'}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
