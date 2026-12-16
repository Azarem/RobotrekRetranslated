

highlight_palette_table [
  &no_highlight_str
  &no_highlight_str
  &no_highlight_str
  &highlight_str
  &no_highlight_str
  &no_highlight_str
  &no_highlight_str
]

highlight_str ~[PAL:8]►~
no_highlight_str ~[PAL:4] ~

travel_highlight_table [
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
  &travel_no_highlight_str
]

travel_highlight_str ~[PAL:8]►~
travel_no_highlight_str ~[PAL:0] ~

cheat_highlight_table [
  &no_highlight_str
  &no_highlight_str
  &highlight_str
  &no_highlight_str
  &no_highlight_str
]

toggle_highlight_table [
  &toggle_no_highlight_str
  &toggle_highlight_str
  &toggle_no_highlight_str
]

toggle_highlight_str ~ ON~
toggle_no_highlight_str ~OFF~

scene_lokup [
  &scene_worlds
  &scene_present
  &scene_past
  &scene_space

  &scene_boot
  &scene_logo
  &scene_title
  &scene_diary_menu
  &scene_prlg_space
  &scene_prlg_rococo
  &scene_prlg_hackers
  &scene_prlg_mayhem
  &scene_prlg_androids
  &scene_prlg_inventor
  
  &scene_rococo
  &scene_rococo_town
  &scene_hero_house
  &scene_rnd
  &scene_pops_house
  &scene_pops_upstairs
  &scene_cokers_house
  &scene_cokers_upstairs
  &scene_stellas_house
  &scene_stellas_upstairs
  &scene_police_station
  &scene_carls_house
  &scene_crispy_shop
  &scene_sewer_entrance
  &scene_flavons_house

  &scene_central_continent
  &scene_harbor
  &scene_fathers_yard
  &scene_fathers_house
  &scene_forest
  &scene_river
  &scene_family_tomb
  &scene_tomb_inner
  &scene_chicken_farm
  &scene_chicken_house

  &scene_cutscenes
  &scene_flavon_flashback
  &scene_flavon_escape
]


scene_worlds            ~-Overworld               ~
scene_present           ~  Present                ~
scene_past              ~  Past                   ~
scene_space             ~  Space                  ~
scene_boot              ~-Boot                    ~
scene_logo              ~  Boot Logo              ~
scene_title             ~  Title Screen           ~
scene_diary_menu        ~  Diary Menu             ~
scene_prlg_space        ~  Prologue - Space       ~
scene_prlg_rococo       ~  Prologue - Rococo      ~
scene_prlg_hackers      ~  Prologue - Hackers     ~
scene_prlg_mayhem       ~  Prologue - Mayhem      ~
scene_prlg_androids     ~  Prologue - Androids    ~
scene_prlg_inventor     ~  Prologue - Inventor    ~

scene_rococo            ~-Rococo                  ~
scene_rococo_town       ~  Rococo Town            ~  ;000A
scene_hero_house        ~  Your House             ~  ;000B
scene_rnd               ~  Research & Development ~  ;000C
scene_pops_house        ~  Pops House             ~  ;000D
scene_pops_upstairs     ~  Pops Upstairs          ~  ;000E
scene_cokers_house      ~  Coker's House          ~  ;000F
scene_cokers_upstairs   ~  Coker's Upstairs       ~  ;0010
scene_stellas_house     ~  Stella's House         ~  ;0011
scene_stellas_upstairs  ~  Stella's Upstairs      ~  ;0012
scene_police_station    ~  Police Station         ~  ;0013
scene_carls_house       ~  Carl's House           ~  ;0014
scene_crispy_shop       ~  Crispy Shop            ~  ;0015
scene_sewer_entrance    ~  Sewer Entrance         ~  ;0016
scene_flavons_house     ~  Flavon's House         ~  ;001A

scene_central_continent ~-Central Continent       ~
scene_harbor            ~  Harbor                 ~  ;0018
scene_fathers_yard      ~  Father's Yard          ~  ;0017
scene_fathers_house     ~  Father's House         ~  ;0019
scene_forest            ~  Forest                 ~  ;001C
scene_river             ~  River                  ~  ;001D
scene_family_tomb       ~  Family Tomb            ~  ;006F
scene_tomb_inner        ~  Family Tomb - Inner    ~  ;0070
scene_chicken_farm      ~  Chicken Farm           ~  ;0071
scene_chicken_house     ~  Chicken Farm - House   ~  ;0072

scene_cutscenes         ~-Cutscenes               ~
scene_flavon_flashback  ~  Flavon's Flashback     ~  ;006D
scene_flavon_escape     ~  Flavon's Escape        ~  ;006E


scene_index [
  #$0000 #$0001 #$0002 #$0003  ;4
  #$0000 #$01C1 #$0004 #$0005 #$0006 #$0036 #$0007 #$0035 #$0008 #$0009  ;10
  #$0000 #$000A #$000B #$000C #$000D #$000E #$000F #$0010 #$0011 #$0012 #$0013 #$0014 #$0015 #$0016 #$001A   ;15
  #$0000 #$0018 #$0017 #$0019 #$001C #$001D #$006F #$0070 #$0071 #$0072  ;10
  #$0000 #$006D #$006E  ;3
]

;total 42

--------------------------------------------------
;Inventory

index_lookup [
  &index_01
  &index_02
  &index_03
  &index_04
  &index_05
  &index_06
  &index_07
  &index_08
  &index_09
  &index_10
  &index_11
  &index_12
  &index_13
  &index_14
  &index_15
  &index_16
  &index_17
  &index_18
  &index_19
  &index_20
  &index_21
  &index_22
  &index_23
  &index_24
  &index_25
  &index_26
  &index_27
  &index_28
  &index_29
  &index_30
  &index_31
  &index_32
  &index_33
  &index_34
  &index_35
  &index_36
  &index_37
  &index_38
  &index_39
  &index_40
  &index_41
  &index_42
  &index_43
  &index_44
  &index_45
  &index_46
  &index_47
  &index_48
  &index_49
  &index_50
  &index_51
  &index_52
  &index_53
  &index_54
  &index_55
  &index_56
  &index_57
  &index_58
  &index_59
  &index_60
  &index_61
  &index_62
  &index_63
  &index_64
  &index_65
  &index_66
  &index_67
  &index_68
  &index_69
  &index_70
  &index_71
]

index_01 ~01~
index_02 ~02~
index_03 ~03~
index_04 ~04~
index_05 ~05~
index_06 ~06~
index_07 ~07~
index_08 ~08~
index_09 ~09~
index_10 ~10~
index_11 ~11~
index_12 ~12~
index_13 ~13~
index_14 ~14~
index_15 ~15~
index_16 ~16~
index_17 ~17~
index_18 ~18~
index_19 ~19~
index_20 ~20~
index_21 ~21~
index_22 ~22~
index_23 ~23~
index_24 ~24~
index_25 ~25~
index_26 ~26~
index_27 ~27~
index_28 ~28~
index_29 ~29~
index_30 ~30~
index_31 ~31~
index_32 ~32~
index_33 ~33~
index_34 ~34~
index_35 ~35~
index_36 ~36~
index_37 ~37~
index_38 ~38~
index_39 ~39~
index_40 ~40~
index_41 ~41~
index_42 ~42~
index_43 ~43~
index_44 ~44~
index_45 ~45~
index_46 ~46~
index_47 ~47~
index_48 ~48~
index_49 ~49~
index_50 ~50~
index_51 ~51~
index_52 ~52~
index_53 ~53~
index_54 ~54~
index_55 ~55~
index_56 ~56~
index_57 ~57~
index_58 ~58~
index_59 ~59~
index_60 ~60~
index_61 ~61~
index_62 ~62~
index_63 ~63~
index_64 ~64~
index_65 ~65~
index_66 ~66~
index_67 ~67~
index_68 ~68~
index_69 ~69~
index_70 ~70~
index_71 ~71~


inventory_name_table [
  &item_entry_nothing
  &item_entry_sword1
  &item_entry_sword2
  &item_entry_sword3
  &item_entry_sword4
  &item_entry_axe1
  &item_entry_axe2
  &item_entry_axe3
  &item_entry_blade1
  &item_entry_blade2
  &item_entry_blade3
  &item_entry_blade4
  &item_entry_hammer1
  &item_entry_hammer2
  &item_entry_hammer3
  &item_entry_celtis1
  &item_entry_celtis2    ;10
  &item_entry_celtis3
  &item_entry_punch1
  &item_entry_punch2
  &item_entry_punch3
  &item_entry_blow1
  &item_entry_blow2
  &item_entry_blow3
  &item_entry_shot1
  &item_entry_shot2
  &item_entry_shot3
  &item_entry_F993
  &item_entry_F99C
  &item_entry_F9A5
  &item_entry_F9AE
  &item_entry_F9B7
  &item_entry_F9C0    ;20
  &item_entry_F9C9
  &item_entry_F9D2
  &item_entry_F9DB
  &item_entry_F9E4
  &item_entry_F9ED
  &item_entry_F9F6
  &item_entry_F9FF
  &item_entry_FA11
  &item_entry_FA23
  &item_entry_FA35
  &item_entry_FA47
  &item_entry_FA59
  &item_entry_FA6B
  &item_entry_FA74
  &item_entry_FA7D
  &item_entry_FA86    ;30
  &item_entry_FA8F
  &item_entry_FA98
  &item_entry_FAA1
  &item_entry_FAAA
  &item_entry_FAB3
  &item_entry_FABC
  &item_entry_FAC5
  &item_entry_FACE
  &item_entry_FAD7
  &item_entry_FAE0
  &item_entry_FAF2
  &item_entry_FAFB
  &item_entry_FB04
  &item_entry_FB0D
  &item_entry_FB16
  &item_entry_FB28    ;40
  &item_entry_FB31
  &item_entry_FB43
  &item_entry_FB4C
  &item_entry_FB55
  &item_entry_FB5E
  &item_entry_FB67
  &item_entry_FB70
  &item_entry_FB79
  &item_entry_FB8B
  &item_entry_FB94
  &item_entry_FB9D
  &item_entry_FBA6
  &item_entry_FBAF
  &item_entry_FBC1
  &item_entry_FBCA
  &item_entry_FBDC    ;50
  &item_entry_FBE5
  &item_entry_FBEE
  &item_entry_FBF7
  &item_entry_FC00
  &item_entry_FC09
  &item_entry_FC12
  &item_entry_FC1B
  &item_entry_FC24
  &item_entry_FC2D
  &item_entry_FC36
  &item_entry_FC3F
  &item_entry_FC48
  &item_entry_FC51
  &item_entry_FC5A
  &item_entry_FC63
  &item_entry_FC6C    ;60
  &item_entry_FC75
]


item_entry_nothing ~Nothing       ~
item_entry_sword1  ~Sword 1       ~
item_entry_sword2  ~Sword 2       ~
item_entry_sword3  ~Sword 3       ~
item_entry_sword4  ~Sword 4       ~
item_entry_axe1    ~Axe 1         ~
item_entry_axe2    ~Axe 2         ~
item_entry_axe3    ~Axe 3         ~
item_entry_blade1  ~Blade 1       ~
item_entry_blade2  ~Blade 2       ~
item_entry_blade3  ~Blade 3       ~
item_entry_blade4  ~Blade 4       ~
item_entry_hammer1 ~Hammer 1      ~
item_entry_hammer2 ~Hammer 2      ~
item_entry_hammer3 ~Hammer 3      ~
item_entry_celtis1 ~Celtis 1      ~
item_entry_celtis2 ~Celtis 2      ~    ;10
item_entry_celtis3 ~Celtis 3      ~
item_entry_punch1  ~Punch 1       ~
item_entry_punch2  ~Punch 2       ~
item_entry_punch3  ~Punch 3       ~
item_entry_blow1   ~Blow 1        ~
item_entry_blow2   ~Blow 2        ~
item_entry_blow3   ~Blow 3        ~
item_entry_shot1   ~Shot 1        ~
item_entry_shot2   ~Shot 2        ~
item_entry_shot3   ~Shot 3        ~
item_entry_F993 ~Laser 1       ~
item_entry_F99C ~Laser 2       ~
item_entry_F9A5 ~Laser 3       ~
item_entry_F9AE ~Bomb 1        ~
item_entry_F9B7 ~Bomb 2        ~
item_entry_F9C0 ~Bomb 3        ~    ;20
item_entry_F9C9 ~Bomb 4        ~
item_entry_F9D2 ~Shield 1      ~
item_entry_F9DB ~Shield 2      ~
item_entry_F9E4 ~Shield 3      ~
item_entry_F9ED ~Shield 4      ~
item_entry_F9F6 ~Shield 5      ~
item_entry_F9FF ~Empty Pack    ~
item_entry_FA11 ~Power Pack    ~
item_entry_FA23 ~Shield Pack   ~
item_entry_FA35 ~Turbo Pack    ~
item_entry_FA47 ~Solar Pack    ~
item_entry_FA59 ~Quick Pack    ~
item_entry_FA6B ~Boots 1       ~
item_entry_FA74 ~Boots 2       ~
item_entry_FA7D ~Boots 3       ~
item_entry_FA86 ~Boots 4       ~    ;30
item_entry_FA8F ~Boots 5       ~
item_entry_FA98 ~Boots 6       ~
item_entry_FAA1 ~Transceiver   ~
item_entry_FAAA ~Horn          ~
item_entry_FAB3 ~Drill         ~
item_entry_FABC ~Vanish        ~
item_entry_FAC5 ~Change        ~
item_entry_FACE ~Glasses       ~
item_entry_FAD7 ~Key           ~
item_entry_FAE0 ~Little Robot  ~
item_entry_FAF2 ~Light         ~
item_entry_FAFB ~Seed          ~
item_entry_FB04 ~Blimp         ~
item_entry_FB0D ~Spaceship     ~
item_entry_FB16 ~Warp System   ~
item_entry_FB28 ~Relay         ~    ;40
item_entry_FB31 ~Cyber Jack    ~
item_entry_FB43 ~Red Jar       ~
item_entry_FB4C ~Blue Jar      ~
item_entry_FB55 ~Yellow Jar    ~
item_entry_FB5E ~Jewel         ~
item_entry_FB67 ~Letter        ~
item_entry_FB70 ~Litho         ~
item_entry_FB79 ~Leader's Badge~
item_entry_FB8B ~Badge 2       ~
item_entry_FB94 ~Stone 1       ~
item_entry_FB9D ~Stone 2       ~
item_entry_FBA6 ~Stone 3       ~
item_entry_FBAF ~Red Flower    ~
item_entry_FBC1 ~Sphere        ~
item_entry_FBCA ~Rusty Drill   ~
item_entry_FBDC ~Scrap A       ~    ;50
item_entry_FBE5 ~Scrap B       ~
item_entry_FBEE ~Scrap 1       ~
item_entry_FBF7 ~Scrap 2       ~
item_entry_FC00 ~Scrap 3       ~
item_entry_FC09 ~Scrap 4       ~
item_entry_FC12 ~Scrap 5       ~
item_entry_FC1B ~Scrap 6       ~
item_entry_FC24 ~Scrap 7       ~
item_entry_FC2D ~Scrap 8       ~
item_entry_FC36 ~Scrap 9       ~
item_entry_FC3F ~Scrap 10      ~
item_entry_FC48 ~Smoke         ~
item_entry_FC51 ~Cure          ~
item_entry_FC5A ~Clean         ~
item_entry_FC63 ~Repair        ~
item_entry_FC6C ~Big Bomb      ~    ;60
item_entry_FC75 ~Weather       ~


inventory_lookup_table [
  #$0000
  #$0001
  #$0002
  #$0003
  #$0004
  #$0005
  #$0006
  #$0007
  #$0008
  #$0009
  #$000A
  #$000B
  #$000C
  #$000D
  #$000E
  #$000F
  #$0010    ;10
  #$0011
  #$0012
  #$0013
  #$0014
  #$0015
  #$0016
  #$0017
  #$0018
  #$0019
  #$001A
  #$001B
  #$001C
  #$001D
  #$001E
  #$001F
  #$0020    ;20
  #$0021
  #$0022
  #$0023
  #$0024
  #$0025
  #$0026
  #$0027
  #$0028
  #$0029
  #$002A
  #$002B
  #$002C
  #$002D
  #$002E
  #$002F
  #$0030    ;30
  #$0031
  #$0032
  #$0049
  #$004A
  #$004B
  #$004C
  #$004D
  #$004E
  #$004F
  #$0050
  #$0051
  #$0052
  #$0053
  #$0054
  #$0055
  #$0056    ;40
  #$0057
  #$0058
  #$0059
  #$005A
  #$005B
  #$005C
  #$005D
  #$005E
  #$005F
  #$0060
  #$0061
  #$0062
  #$0063
  #$0064
  #$0065
  #$0066    ;50
  #$0067
  #$0068
  #$0069
  #$006A
  #$006B
  #$006C
  #$006D
  #$006E
  #$006F
  #$0070
  #$0071
  #$0074
  #$0075
  #$0076
  #$0077
  #$0078    ;60
  #$0079
]

inventory_reverse_table [
  #$0000
  #$0001
  #$0002
  #$0003
  #$0004
  #$0005
  #$0006
  #$0007
  #$0008
  #$0009
  #$000A
  #$000B
  #$000C
  #$000D
  #$000E
  #$000F
  #$0010    ;10
  #$0011
  #$0012
  #$0013
  #$0014
  #$0015
  #$0016
  #$0017
  #$0018
  #$0019
  #$001A
  #$001B
  #$001C
  #$001D
  #$001E
  #$001F
  #$0020    ;20
  #$0021
  #$0022
  #$0023
  #$0024
  #$0025
  #$0026
  #$0027
  #$0028
  #$0029
  #$002A
  #$002B
  #$002C
  #$002D
  #$002E
  #$002F
  #$0030    ;30
  #$0031
  #$0032
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000    ;40
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0000
  #$0033
  #$0034
  #$0035
  #$0036
  #$0037
  #$0038
  #$0039
  #$003A    ;50
  #$003B
  #$003C
  #$003D
  #$003E
  #$003F
  #$0040
  #$0041
  #$0042
  #$0043
  #$0044
  #$0045
  #$0046
  #$0047
  #$0048
  #$0049
  #$004A    ;60
  #$004B
  #$004C
  #$004D
  #$004E
  #$004F
  #$0050
  #$0051
  #$0052
  #$0053
  #$0054
  #$0055
  #$0056
  #$0057
  #$0058
  #$0059
  #$005A    ;70
  #$005B
  #$0000
  #$0000
  #$005C
  #$005D
  #$005E
  #$005F
  #$0060
  #$0061
]

item_highlight_lookup [
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
  &item_no_highlight_str
]

item_highlight_str ~[PAL:C]~
item_no_highlight_str ~~


flag_lookup [
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
  &flag_temp
]

flag_temp ~TEMP~