export type Countries = Country[]

export interface Country {
  name: Name
  tld?: string[]
  cca2: string
  ccn3?: string
  cioc?: string
  independent: boolean
  status: string
  unMember: boolean
  currencies?: Currencies
  idd: Idd
  capital?: string[]
  altSpellings: string[]
  region: string
  subregion?: string
  languages?: Languages
  latlng: number[]
  landlocked: boolean
  borders?: string[]
  area: number
  demonyms: Demonyms
  cca3: string
  translations: Translations
  flag: string
  maps: Maps
  population: number
  gini?: Gini
  fifa?: string
  car: Car
  timezones: string[]
  continents: string[]
  flags: Flags
  coatOfArms: CoatOfArms
  startOfWeek: string
  capitalInfo: CapitalInfo
  postalCode: PostalCode
}

export interface Name {
  common: string
  official: string
  nativeName?: NativeName
}

export interface NativeName {
  eng?: Eng
  pau?: Pau
  zho?: Zho
  fra?: Fra
  bos?: Bos
  hrv?: Hrv
  srp?: Srp
  rus?: Rus
  tgk?: Tgk
  amh?: Amh
  niu?: Niu
  ben?: Ben
  nld?: Nld
  ita?: Ita
  lat?: Lat
  hun?: Hun
  gsw?: Gsw
  roh?: Roh
  nno?: Nno
  nob?: Nob
  smi?: Smi
  msa?: Msa
  slk?: Slk
  sot?: Sot
  spa?: Spa
  pap?: Pap
  ara?: Ara
  sin?: Sin
  tam?: Tam
  grn?: Grn
  kon?: Kon
  lin?: Lin
  lua?: Lua
  swa?: Swa
  aym?: Aym
  que?: Que
  por?: Por
  mya?: Mya
  dzo?: Dzo
  prs?: Prs
  pus?: Pus
  tuk?: Tuk
  smo?: Smo
  tet?: Tet
  sag?: Sag
  tha?: Tha
  mon?: Mon
  ton?: Ton
  zdj?: Zdj
  swe?: Swe
  fij?: Fij
  hif?: Hif
  afr?: Afr
  nbl?: Nbl
  nso?: Nso
  ssw?: Ssw
  tsn?: Tsn
  tso?: Tso
  ven?: Ven
  xho?: Xho
  zul?: Zul
  fas?: Fas
  aze?: Aze
  nep?: Nep
  ron?: Ron
  kin?: Kin
  cnr?: Cnr
  kir?: Kir
  run?: Run
  gil?: Gil
  cat?: Cat
  kaz?: Kaz
  ell?: Ell
  tur?: Tur
  ind?: Ind
  jpn?: Jpn
  est?: Est
  cal?: Cal
  cha?: Cha
  nor?: Nor
  ber?: Ber
  mey?: Mey
  mlg?: Mlg
  lao?: Lao
  som?: Som
  hat?: Hat
  ces?: Ces
  mlt?: Mlt
  mfe?: Mfe
  urd?: Urd
  lav?: Lav
  lit?: Lit
  deu?: Deu
  ltz?: Ltz
  mkd?: Mkd
  tkl?: Tkl
  sqi?: Sqi
  mri?: Mri
  nzs?: Nzs
  rar?: Rar
  slv?: Slv
  bis?: Bis
  dan?: Dan
  fil?: Fil
  uzb?: Uzb
  fin?: Fin
  kor?: Kor
  fao?: Fao
  hin?: Hin
  kat?: Kat
  bjz?: Bjz
  nya?: Nya
  heb?: Heb
  glv?: Glv
  bel?: Bel
  her?: Her
  hgm?: Hgm
  kwn?: Kwn
  loz?: Loz
  ndo?: Ndo
  pol?: Pol
  div?: Div
  kal?: Kal
  gle?: Gle
  mah?: Mah
  tvl?: Tvl
  tir?: Tir
  arc?: Arc
  ckb?: Ckb
  ukr?: Ukr
  nau?: Nau
  crs?: Crs
  bul?: Bul
  bwg?: Bwg
  kck?: Kck
  khi?: Khi
  ndc?: Ndc
  nde?: Nde
  sna?: Sna
  toi?: Toi
  zib?: Zib
  nrf?: Nrf
  bar?: Bar
  pov?: Pov
  pih?: Pih
  isl?: Isl
  hmo?: Hmo
  tpi?: Tpi
  khm?: Khm
  jam?: Jam
  hye?: Hye
  vie?: Vie
  nfr?: Nfr
}

export interface Eng {
  official: string
  common: string
}

export interface Pau {
  official: string
  common: string
}

export interface Zho {
  official: string
  common: string
}

export interface Fra {
  official: string
  common: string
}

export interface Bos {
  official: string
  common: string
}

export interface Hrv {
  official: string
  common: string
}

export interface Srp {
  official: string
  common: string
}

export interface Rus {
  official: string
  common: string
}

export interface Tgk {
  official: string
  common: string
}

export interface Amh {
  official: string
  common: string
}

export interface Niu {
  official: string
  common: string
}

export interface Ben {
  official: string
  common: string
}

export interface Nld {
  official: string
  common: string
}

export interface Ita {
  official: string
  common: string
}

export interface Lat {
  official: string
  common: string
}

export interface Hun {
  official: string
  common: string
}

export interface Gsw {
  official: string
  common: string
}

export interface Roh {
  official: string
  common: string
}

export interface Nno {
  official: string
  common: string
}

export interface Nob {
  official: string
  common: string
}

export interface Smi {
  official: string
  common: string
}

export interface Msa {
  official: string
  common: string
}

export interface Slk {
  official: string
  common: string
}

export interface Sot {
  official: string
  common: string
}

export interface Spa {
  official: string
  common: string
}

export interface Pap {
  official: string
  common: string
}

export interface Ara {
  official: string
  common: string
}

export interface Sin {
  official: string
  common: string
}

export interface Tam {
  official: string
  common: string
}

export interface Grn {
  official: string
  common: string
}

export interface Kon {
  official: string
  common: string
}

export interface Lin {
  official: string
  common: string
}

export interface Lua {
  official: string
  common: string
}

export interface Swa {
  official: string
  common: string
}

export interface Aym {
  official: string
  common: string
}

export interface Que {
  official: string
  common: string
}

export interface Por {
  official: string
  common: string
}

export interface Mya {
  official: string
  common: string
}

export interface Dzo {
  official: string
  common: string
}

export interface Prs {
  official: string
  common: string
}

export interface Pus {
  official: string
  common: string
}

export interface Tuk {
  official: string
  common: string
}

export interface Smo {
  official: string
  common: string
}

export interface Tet {
  official: string
  common: string
}

export interface Sag {
  official: string
  common: string
}

export interface Tha {
  official: string
  common: string
}

export interface Mon {
  official: string
  common: string
}

export interface Ton {
  official: string
  common: string
}

export interface Zdj {
  official: string
  common: string
}

export interface Swe {
  official: string
  common: string
}

export interface Fij {
  official: string
  common: string
}

export interface Hif {
  official: string
  common: string
}

export interface Afr {
  official: string
  common: string
}

export interface Nbl {
  official: string
  common: string
}

export interface Nso {
  official: string
  common: string
}

export interface Ssw {
  official: string
  common: string
}

export interface Tsn {
  official: string
  common: string
}

export interface Tso {
  official: string
  common: string
}

export interface Ven {
  official: string
  common: string
}

export interface Xho {
  official: string
  common: string
}

export interface Zul {
  official: string
  common: string
}

export interface Fas {
  official: string
  common: string
}

export interface Aze {
  official: string
  common: string
}

export interface Nep {
  official: string
  common: string
}

export interface Ron {
  official: string
  common: string
}

export interface Kin {
  official: string
  common: string
}

export interface Cnr {
  official: string
  common: string
}

export interface Kir {
  official: string
  common: string
}

export interface Run {
  official: string
  common: string
}

export interface Gil {
  official: string
  common: string
}

export interface Cat {
  official: string
  common: string
}

export interface Kaz {
  official: string
  common: string
}

export interface Ell {
  official: string
  common: string
}

export interface Tur {
  official: string
  common: string
}

export interface Ind {
  official: string
  common: string
}

export interface Jpn {
  official: string
  common: string
}

export interface Est {
  official: string
  common: string
}

export interface Cal {
  official: string
  common: string
}

export interface Cha {
  official: string
  common: string
}

export interface Nor {
  official: string
  common: string
}

export interface Ber {
  official: string
  common: string
}

export interface Mey {
  official: string
  common: string
}

export interface Mlg {
  official: string
  common: string
}

export interface Lao {
  official: string
  common: string
}

export interface Som {
  official: string
  common: string
}

export interface Hat {
  official: string
  common: string
}

export interface Ces {
  official: string
  common: string
}

export interface Mlt {
  official: string
  common: string
}

export interface Mfe {
  official: string
  common: string
}

export interface Urd {
  official: string
  common: string
}

export interface Lav {
  official: string
  common: string
}

export interface Lit {
  official: string
  common: string
}

export interface Deu {
  official: string
  common: string
}

export interface Ltz {
  official: string
  common: string
}

export interface Mkd {
  official: string
  common: string
}

export interface Tkl {
  official: string
  common: string
}

export interface Sqi {
  official: string
  common: string
}

export interface Mri {
  official: string
  common: string
}

export interface Nzs {
  official: string
  common: string
}

export interface Rar {
  official: string
  common: string
}

export interface Slv {
  official: string
  common: string
}

export interface Bis {
  official: string
  common: string
}

export interface Dan {
  official: string
  common: string
}

export interface Fil {
  official: string
  common: string
}

export interface Uzb {
  official: string
  common: string
}

export interface Fin {
  official: string
  common: string
}

export interface Kor {
  official: string
  common: string
}

export interface Fao {
  official: string
  common: string
}

export interface Hin {
  official: string
  common: string
}

export interface Kat {
  official: string
  common: string
}

export interface Bjz {
  official: string
  common: string
}

export interface Nya {
  official: string
  common: string
}

export interface Heb {
  official: string
  common: string
}

export interface Glv {
  official: string
  common: string
}

export interface Bel {
  official: string
  common: string
}

export interface Her {
  official: string
  common: string
}

export interface Hgm {
  official: string
  common: string
}

export interface Kwn {
  official: string
  common: string
}

export interface Loz {
  official: string
  common: string
}

export interface Ndo {
  official: string
  common: string
}

export interface Pol {
  official: string
  common: string
}

export interface Div {
  official: string
  common: string
}

export interface Kal {
  official: string
  common: string
}

export interface Gle {
  official: string
  common: string
}

export interface Mah {
  official: string
  common: string
}

export interface Tvl {
  official: string
  common: string
}

export interface Tir {
  official: string
  common: string
}

export interface Arc {
  official: string
  common: string
}

export interface Ckb {
  official: string
  common: string
}

export interface Ukr {
  official: string
  common: string
}

export interface Nau {
  official: string
  common: string
}

export interface Crs {
  official: string
  common: string
}

export interface Bul {
  official: string
  common: string
}

export interface Bwg {
  official: string
  common: string
}

export interface Kck {
  official: string
  common: string
}

export interface Khi {
  official: string
  common: string
}

export interface Ndc {
  official: string
  common: string
}

export interface Nde {
  official: string
  common: string
}

export interface Sna {
  official: string
  common: string
}

export interface Toi {
  official: string
  common: string
}

export interface Zib {
  official: string
  common: string
}

export interface Nrf {
  official: string
  common: string
}

export interface Bar {
  official: string
  common: string
}

export interface Pov {
  official: string
  common: string
}

export interface Pih {
  official: string
  common: string
}

export interface Isl {
  official: string
  common: string
}

export interface Hmo {
  official: string
  common: string
}

export interface Tpi {
  official: string
  common: string
}

export interface Khm {
  official: string
  common: string
}

export interface Jam {
  official: string
  common: string
}

export interface Hye {
  official: string
  common: string
}

export interface Vie {
  official: string
  common: string
}

export interface Nfr {
  official: string
  common: string
}

export interface Currencies {
  USD?: Usd
  CNY?: Cny
  EUR?: Eur
  BAM?: Bam
  TJS?: Tjs
  ETB?: Etb
  KYD?: Kyd
  XOF?: Xof
  NZD?: Nzd
  BDT?: Bdt
  HUF?: Huf
  CHF?: Chf
  GHS?: Ghs
  NOK?: Nok
  MYR?: Myr
  GMD?: Gmd
  LSL?: Lsl
  ZAR?: Zar
  ANG?: Ang
  XAF?: Xaf
  LKR?: Lkr
  ARS?: Ars
  CDF?: Cdf
  BOB?: Bob
  SYP?: Syp
  AUD?: Aud
  MMK?: Mmk
  BTN?: Btn
  INR?: Inr
  AFN?: Afn
  XCD?: Xcd
  PYG?: Pyg
  THB?: Thb
  LYD?: Lyd
  NGN?: Ngn
  MXN?: Mxn
  HNL?: Hnl
  SLE?: Sle
  KWD?: Kwd
  XPF?: Xpf
  GBP?: Gbp
  SHP?: Shp
  GGP?: Ggp
  DJF?: Djf
  VND?: Vnd
  AMD?: Amd
  ZMW?: Zmw
  SRD?: Srd
  JMD?: Jmd
  KHR?: Khr
  PGK?: Pgk
  CRC?: Crc
  TTD?: Ttd
  ISK?: Isk
  VES?: Ves
  TZS?: Tzs
  MAD?: Mad
  BHD?: Bhd
  COP?: Cop
  JEP?: Jep
  ZWL?: Zwl
  NIO?: Nio
  CLP?: Clp
  PEN?: Pen
  AOA?: Aoa
  DZD?: Dzd
  BGN?: Bgn
  SCR?: Scr
  TRY?: Try
  HKD?: Hkd
  LRD?: Lrd
  UAH?: Uah
  IQD?: Iqd
  UGX?: Ugx
  DOP?: Dop
  WST?: Wst
  ERN?: Ern
  TVD?: Tvd
  TND?: Tnd
  GIP?: Gip
  SBD?: Sbd
  KPW?: Kpw
  GYD?: Gyd
  DKK?: Dkk
  SGD?: Sgd
  MVR?: Mvr
  PLN?: Pln
  BRL?: Brl
  GTQ?: Gtq
  NAD?: Nad
  BYN?: Byn
  IMP?: Imp
  ILS?: Ils
  AWG?: Awg
  MWK?: Mwk
  BZD?: Bzd
  GEL?: Gel
  BMD?: Bmd
  TWD?: Twd
  YER?: Yer
  MZN?: Mzn
  QAR?: Qar
  FOK?: Fok
  MNT?: Mnt
  PAB?: Pab
  TOP?: Top
  KMF?: Kmf
  SEK?: Sek
  GNF?: Gnf
  FJD?: Fjd
  SAR?: Sar
  CVE?: Cve
  IRR?: Irr
  AZN?: Azn
  NPR?: Npr
  LBP?: Lbp
  SSP?: Ssp
  STN?: Stn
  MDL?: Mdl
  RWF?: Rwf
  KGS?: Kgs
  BIF?: Bif
  KID?: Kid
  BBD?: Bbd
  KZT?: Kzt
  JOD?: Jod
  MOP?: Mop
  IDR?: Idr
  BND?: Bnd
  JPY?: Jpy
  CAD?: Cad
  AED?: Aed
  BWP?: Bwp
  MRU?: Mru
  MGA?: Mga
  LAK?: Lak
  SOS?: Sos
  HTG?: Htg
  FKP?: Fkp
  CZK?: Czk
  BSD?: Bsd
  MUR?: Mur
  PKR?: Pkr
  SDG?: Sdg
  MKD?: Mkd2
  RSD?: Rsd
  KES?: Kes
  CUC?: Cuc
  CUP?: Cup
  SZL?: Szl
  ALL?: All
  RON?: Ron2
  OMR?: Omr
  EGP?: Egp
  RUB?: Rub
  TMT?: Tmt
  CKD?: Ckd
  VUV?: Vuv
  UYU?: Uyu
  PHP?: Php
  UZS?: Uzs
  KRW?: Krw
}

export interface Usd {
  symbol: string
  name: string
}

export interface Cny {
  symbol: string
  name: string
}

export interface Eur {
  symbol: string
  name: string
}

export interface Bam {
  symbol: string
  name: string
}

export interface Tjs {
  symbol: string
  name: string
}

export interface Etb {
  symbol: string
  name: string
}

export interface Kyd {
  symbol: string
  name: string
}

export interface Xof {
  symbol: string
  name: string
}

export interface Nzd {
  symbol: string
  name: string
}

export interface Bdt {
  symbol: string
  name: string
}

export interface Huf {
  symbol: string
  name: string
}

export interface Chf {
  symbol: string
  name: string
}

export interface Ghs {
  symbol: string
  name: string
}

export interface Nok {
  symbol: string
  name: string
}

export interface Myr {
  symbol: string
  name: string
}

export interface Gmd {
  symbol: string
  name: string
}

export interface Lsl {
  symbol: string
  name: string
}

export interface Zar {
  symbol: string
  name: string
}

export interface Ang {
  symbol: string
  name: string
}

export interface Xaf {
  symbol: string
  name: string
}

export interface Lkr {
  symbol: string
  name: string
}

export interface Ars {
  symbol: string
  name: string
}

export interface Cdf {
  symbol: string
  name: string
}

export interface Bob {
  symbol: string
  name: string
}

export interface Syp {
  symbol: string
  name: string
}

export interface Aud {
  symbol: string
  name: string
}

export interface Mmk {
  symbol: string
  name: string
}

export interface Btn {
  symbol: string
  name: string
}

export interface Inr {
  symbol: string
  name: string
}

export interface Afn {
  symbol: string
  name: string
}

export interface Xcd {
  symbol: string
  name: string
}

export interface Pyg {
  symbol: string
  name: string
}

export interface Thb {
  symbol: string
  name: string
}

export interface Lyd {
  symbol: string
  name: string
}

export interface Ngn {
  symbol: string
  name: string
}

export interface Mxn {
  symbol: string
  name: string
}

export interface Hnl {
  symbol: string
  name: string
}

export interface Sle {
  symbol: string
  name: string
}

export interface Kwd {
  symbol: string
  name: string
}

export interface Xpf {
  symbol: string
  name: string
}

export interface Gbp {
  symbol: string
  name: string
}

export interface Shp {
  symbol: string
  name: string
}

export interface Ggp {
  symbol: string
  name: string
}

export interface Djf {
  symbol: string
  name: string
}

export interface Vnd {
  symbol: string
  name: string
}

export interface Amd {
  symbol: string
  name: string
}

export interface Zmw {
  symbol: string
  name: string
}

export interface Srd {
  symbol: string
  name: string
}

export interface Jmd {
  symbol: string
  name: string
}

export interface Khr {
  symbol: string
  name: string
}

export interface Pgk {
  symbol: string
  name: string
}

export interface Crc {
  symbol: string
  name: string
}

export interface Ttd {
  symbol: string
  name: string
}

export interface Isk {
  symbol: string
  name: string
}

export interface Ves {
  symbol: string
  name: string
}

export interface Tzs {
  symbol: string
  name: string
}

export interface Mad {
  symbol: string
  name: string
}

export interface Bhd {
  symbol: string
  name: string
}

export interface Cop {
  symbol: string
  name: string
}

export interface Jep {
  symbol: string
  name: string
}

export interface Zwl {
  symbol: string
  name: string
}

export interface Nio {
  symbol: string
  name: string
}

export interface Clp {
  symbol: string
  name: string
}

export interface Pen {
  symbol: string
  name: string
}

export interface Aoa {
  symbol: string
  name: string
}

export interface Dzd {
  symbol: string
  name: string
}

export interface Bgn {
  symbol: string
  name: string
}

export interface Scr {
  symbol: string
  name: string
}

export interface Try {
  symbol: string
  name: string
}

export interface Hkd {
  symbol: string
  name: string
}

export interface Lrd {
  symbol: string
  name: string
}

export interface Uah {
  symbol: string
  name: string
}

export interface Iqd {
  symbol: string
  name: string
}

export interface Ugx {
  symbol: string
  name: string
}

export interface Dop {
  symbol: string
  name: string
}

export interface Wst {
  symbol: string
  name: string
}

export interface Ern {
  symbol: string
  name: string
}

export interface Tvd {
  symbol: string
  name: string
}

export interface Tnd {
  symbol: string
  name: string
}

export interface Gip {
  symbol: string
  name: string
}

export interface Sbd {
  symbol: string
  name: string
}

export interface Kpw {
  symbol: string
  name: string
}

export interface Gyd {
  symbol: string
  name: string
}

export interface Dkk {
  symbol: string
  name: string
}

export interface Sgd {
  symbol: string
  name: string
}

export interface Mvr {
  symbol: string
  name: string
}

export interface Pln {
  symbol: string
  name: string
}

export interface Brl {
  symbol: string
  name: string
}

export interface Gtq {
  symbol: string
  name: string
}

export interface Nad {
  symbol: string
  name: string
}

export interface Byn {
  symbol: string
  name: string
}

export interface Imp {
  symbol: string
  name: string
}

export interface Ils {
  symbol: string
  name: string
}

export interface Awg {
  symbol: string
  name: string
}

export interface Mwk {
  symbol: string
  name: string
}

export interface Bzd {
  symbol: string
  name: string
}

export interface Gel {
  symbol: string
  name: string
}

export interface Bmd {
  symbol: string
  name: string
}

export interface Twd {
  symbol: string
  name: string
}

export interface Yer {
  symbol: string
  name: string
}

export interface Mzn {
  symbol: string
  name: string
}

export interface Qar {
  symbol: string
  name: string
}

export interface Fok {
  symbol: string
  name: string
}

export interface Mnt {
  symbol: string
  name: string
}

export interface Pab {
  symbol: string
  name: string
}

export interface Top {
  symbol: string
  name: string
}

export interface Kmf {
  symbol: string
  name: string
}

export interface Sek {
  symbol: string
  name: string
}

export interface Gnf {
  symbol: string
  name: string
}

export interface Fjd {
  symbol: string
  name: string
}

export interface Sar {
  symbol: string
  name: string
}

export interface Cve {
  symbol: string
  name: string
}

export interface Irr {
  symbol: string
  name: string
}

export interface Azn {
  symbol: string
  name: string
}

export interface Npr {
  symbol: string
  name: string
}

export interface Lbp {
  symbol: string
  name: string
}

export interface Ssp {
  symbol: string
  name: string
}

export interface Stn {
  symbol: string
  name: string
}

export interface Mdl {
  symbol: string
  name: string
}

export interface Rwf {
  symbol: string
  name: string
}

export interface Kgs {
  symbol: string
  name: string
}

export interface Bif {
  symbol: string
  name: string
}

export interface Kid {
  symbol: string
  name: string
}

export interface Bbd {
  symbol: string
  name: string
}

export interface Kzt {
  symbol: string
  name: string
}

export interface Jod {
  symbol: string
  name: string
}

export interface Mop {
  symbol: string
  name: string
}

export interface Idr {
  symbol: string
  name: string
}

export interface Bnd {
  symbol: string
  name: string
}

export interface Jpy {
  symbol: string
  name: string
}

export interface Cad {
  symbol: string
  name: string
}

export interface Aed {
  symbol: string
  name: string
}

export interface Bwp {
  symbol: string
  name: string
}

export interface Mru {
  symbol: string
  name: string
}

export interface Mga {
  symbol: string
  name: string
}

export interface Lak {
  symbol: string
  name: string
}

export interface Sos {
  symbol: string
  name: string
}

export interface Htg {
  symbol: string
  name: string
}

export interface Fkp {
  symbol: string
  name: string
}

export interface Czk {
  symbol: string
  name: string
}

export interface Bsd {
  symbol: string
  name: string
}

export interface Mur {
  symbol: string
  name: string
}

export interface Pkr {
  symbol: string
  name: string
}

export interface Sdg {
  symbol: string
  name: string
}

export interface Mkd2 {
  symbol: string
  name: string
}

export interface Rsd {
  symbol: string
  name: string
}

export interface Kes {
  symbol: string
  name: string
}

export interface Cuc {
  symbol: string
  name: string
}

export interface Cup {
  symbol: string
  name: string
}

export interface Szl {
  symbol: string
  name: string
}

export interface All {
  symbol: string
  name: string
}

export interface Ron2 {
  symbol: string
  name: string
}

export interface Omr {
  symbol: string
  name: string
}

export interface Egp {
  symbol: string
  name: string
}

export interface Rub {
  symbol: string
  name: string
}

export interface Tmt {
  symbol: string
  name: string
}

export interface Ckd {
  symbol: string
  name: string
}

export interface Vuv {
  symbol: string
  name: string
}

export interface Uyu {
  symbol: string
  name: string
}

export interface Php {
  symbol: string
  name: string
}

export interface Uzs {
  symbol: string
  name: string
}

export interface Krw {
  symbol: string
  name: string
}

export interface Idd {
  root?: string
  suffixes?: string[]
}

export interface Languages {
  eng?: string
  pau?: string
  zho?: string
  fra?: string
  bos?: string
  hrv?: string
  srp?: string
  rus?: string
  tgk?: string
  amh?: string
  niu?: string
  ben?: string
  nld?: string
  ita?: string
  lat?: string
  hun?: string
  gsw?: string
  roh?: string
  nno?: string
  nob?: string
  smi?: string
  msa?: string
  slk?: string
  sot?: string
  spa?: string
  pap?: string
  ara?: string
  sin?: string
  tam?: string
  grn?: string
  kon?: string
  lin?: string
  lua?: string
  swa?: string
  aym?: string
  que?: string
  por?: string
  mya?: string
  dzo?: string
  prs?: string
  pus?: string
  tuk?: string
  smo?: string
  tet?: string
  sag?: string
  tha?: string
  mon?: string
  ton?: string
  zdj?: string
  swe?: string
  fij?: string
  hif?: string
  afr?: string
  nbl?: string
  nso?: string
  ssw?: string
  tsn?: string
  tso?: string
  ven?: string
  xho?: string
  zul?: string
  fas?: string
  aze?: string
  nep?: string
  ron?: string
  kin?: string
  cnr?: string
  kir?: string
  run?: string
  gil?: string
  cat?: string
  kaz?: string
  ell?: string
  tur?: string
  ind?: string
  jpn?: string
  est?: string
  cal?: string
  cha?: string
  nor?: string
  ber?: string
  mey?: string
  mlg?: string
  lao?: string
  som?: string
  hat?: string
  ces?: string
  mlt?: string
  mfe?: string
  urd?: string
  lav?: string
  lit?: string
  deu?: string
  ltz?: string
  mkd?: string
  tkl?: string
  sqi?: string
  mri?: string
  nzs?: string
  rar?: string
  slv?: string
  bis?: string
  dan?: string
  fil?: string
  uzb?: string
  fin?: string
  kor?: string
  fao?: string
  hin?: string
  kat?: string
  bjz?: string
  nya?: string
  heb?: string
  glv?: string
  bel?: string
  her?: string
  hgm?: string
  kwn?: string
  loz?: string
  ndo?: string
  pol?: string
  div?: string
  kal?: string
  gle?: string
  mah?: string
  tvl?: string
  tir?: string
  arc?: string
  ckb?: string
  ukr?: string
  nau?: string
  eus?: string
  glc?: string
  crs?: string
  bul?: string
  bwg?: string
  kck?: string
  khi?: string
  ndc?: string
  nde?: string
  sna?: string
  toi?: string
  zib?: string
  nrf?: string
  pov?: string
  pih?: string
  isl?: string
  hmo?: string
  tpi?: string
  khm?: string
  jam?: string
  hye?: string
  vie?: string
  nfr?: string
}

export interface Demonyms {
  eng: Eng2
  fra: Fra2
}

export interface Eng2 {
  f: string
  m: string
}

export interface Fra2 {
  f: string
  m: string
}

export interface Translations {
  ara: Ara2
  bre: Bre
  ces: Ces2
  cym: Cym
  deu: Deu2
  est: Est2
  fin: Fin2
  fra: Fra3
  hrv?: Hrv2
  hun: Hun2
  ind?: Ind2
  ita: Ita2
  jpn?: Jpn2
  kor: Kor2
  nld: Nld2
  per?: Per
  pol: Pol2
  por: Por2
  rus: Rus2
  slk: Slk2
  spa: Spa2
  srp: Srp2
  swe: Swe2
  tur: Tur2
  urd: Urd2
  zho?: Zho2
}

export interface Ara2 {
  official: string
  common: string
}

export interface Bre {
  official: string
  common: string
}

export interface Ces2 {
  official: string
  common: string
}

export interface Cym {
  official: string
  common: string
}

export interface Deu2 {
  official: string
  common: string
}

export interface Est2 {
  official: string
  common: string
}

export interface Fin2 {
  official: string
  common: string
}

export interface Fra3 {
  official: string
  common: string
}

export interface Hrv2 {
  official: string
  common: string
}

export interface Hun2 {
  official: string
  common: string
}

export interface Ind2 {
  official: string
  common: string
}

export interface Ita2 {
  official: string
  common: string
}

export interface Jpn2 {
  official: string
  common: string
}

export interface Kor2 {
  official: string
  common: string
}

export interface Nld2 {
  official: string
  common: string
}

export interface Per {
  official: string
  common: string
}

export interface Pol2 {
  official: string
  common: string
}

export interface Por2 {
  official: string
  common: string
}

export interface Rus2 {
  official: string
  common: string
}

export interface Slk2 {
  official: string
  common: string
}

export interface Spa2 {
  official: string
  common: string
}

export interface Srp2 {
  official: string
  common: string
}

export interface Swe2 {
  official: string
  common: string
}

export interface Tur2 {
  official: string
  common: string
}

export interface Urd2 {
  official: string
  common: string
}

export interface Zho2 {
  official: string
  common: string
}

export interface Maps {
  googleMaps: string
  openStreetMaps: string
}

export interface Gini {
  "2016"?: number
  "2011"?: number
  "2015"?: number
  "2014"?: number
  "2018"?: number
  "2017"?: number
  "2019"?: number
  "2012"?: number
  "2003"?: number
  "2008"?: number
  "1999"?: number
  "2004"?: number
  "2013"?: number
  "2009"?: number
  "1992"?: number
  "2010"?: number
  "2006"?: number
  "1998"?: number
  "2005"?: number
}

export interface Car {
  signs?: string[]
  side: string
}

export interface Flags {
  png: string
  svg: string
  alt?: string
}

export interface CoatOfArms {
  png?: string
  svg?: string
}

export interface CapitalInfo {
  latlng?: number[]
}

export interface PostalCode {
  format?: string
  regex?: string
}
