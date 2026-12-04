// words.js — the built-in dictionary for Ripe Words.
//
// A hand-picked bank of common English words (3 to 9 letters). The game never
// touches the network, so every word it accepts has to live in this file.
// Words are stored as space-separated banks and folded into one Set at boot.

const BANK_A = `
able about above abroad absent absorb accept access acid across act action
actor acute add admit adopt adore adult advice aero affair affect afford
afraid after again age agency agenda agent ago agree ahead aid aim air
airport alarm album alert alike alive all alley allow almost alone aloud
alpha already also alter always amazed amber amount amuse anchor ancient
angel angle angry animal ankle announce annual another answer antique any
apart apology apple apply apron arch area argue arise arm army around arrange
arrive arrow art artist ash ask asleep aspect assess asset assist assume
athlete atlas attack attend attract audio audit august aunt author auto
autumn avenue average avoid awake award aware awful awkward baby back bacon
badge bag bake balance ball bamboo banana band bank bar bare bargain barn
base basic basket bath battle bay beach beam bean bear beat beauty become
bed bee beef beer before beg begin behalf behave behind belief bell belong
below belt bench bend benefit berry beside best bet better beyond bicycle
bid big bill billion biology bird birth bit bite black blade blame blank
blast blend bless blind block blood bloom blow blue board boat body boil
bold bolt bomb bond bone book boost boot border bored born borrow boss both
bottle bottom bounce bowl box brain branch brave bread break breath breeze
brick bridge brief bright bring broad broken brook broom brother brown
brush bubble bucket budget build bulk bull bunch burden burn burst bury bus
bush business busy but butter button buy buyer cable cage cake call calm
camera camp can canal cancel cancer candle candy cane cap capital captain
car carbon card care career careful carpet carry cart case cash cast cat
catch cattle cause cave cease cell cent central century cereal certain
chain chair chalk champion chance change chaos chapter charge charm chart
chase chat cheap check cheek cheer cheese chef chemical chest chicken chief
child chill chin chip chocolate choice choose church cinema circle citizen
city civil claim class clean clear clerk clever click client climate climb
clock close cloth cloud coach coal coast coat code coffee coin cold collect
college colony color column combat come comfort comic comment common compact
company compare compete complete complex compose computer concept concern
concert condition conduct cone conference confess confirm congress connect
consider consist constant contact contain content contest context control
cook cool cope copy corn corner correct cost cottage cotton couch could
count country couple course court cousin cover crack craft crash crazy
cream create credit creek crew cricket crime crisis crisp critic crop cross
crowd crown cruel crush cry culture cup cure curious current curtain curve
custom cycle dad daily damage dance danger dare dark data date daughter
dawn day dead deal dear death debate debt decade decide deck declare deep
deer defeat defect defend define degree delay deliver demand demo dense
deny depart depend deposit depth deputy derive describe desert design desk
detail detect develop device devil diagram dial diamond diary dice die
diet differ digital dinner direct dirt dirty discover discuss disease dish
dismiss display distance ditch dive divide doctor dog doll domain door dose
double doubt dove down dozen draft drag drain drama draw dream dress drift
drill drink drive drop drown drum dry duck due dull dump dust duty each
eager eagle ear early earn earth ease east easy eat echo economy edge edit
education effort egg eight either elbow elder elect elegant element elephant
else email emerge emotion empire employ empty enable end enemy energy
engine enjoy enough ensure enter entire entry envelope equal error escape
essay estate ethic even event every evil exact exam example excess exchange
excite excuse exercise exhibit exist exit expect expense expert explain
explode export expose express extend extra eye fabric face fact factor
factory fade fail fair faith fall false family famous fan fancy far farm
fashion fast fat fate father fault favor fear feather feature february
feed feel fellow female fence festival fever few fiction field fierce fifth
fight figure file fill film final finance find fine finger finish fire firm
first fiscal fish fit fitness fix flag flame flash flat flavor flee fleet
flesh flight float flock floor flour flow fluent fluid fly focus fog fold
folk follow food foot for force forest forget fork form formal former fort
fortune forward found frame free freeze frequent fresh friction friend frog
from front frost fruit fuel full fun function fund funeral funny fur
further future gain galaxy gallery game gap garage garden garlic garment
gas gate gather gear gem general genius gentle genuine gesture get ghost
giant gift girl give glad glance glass glide global glory glove glow goal
goat gold golf good goose govern grace grade grain grand grant grape graph
grasp grass grateful grave gray great green greet grid grief grin grip
grocery ground group grow growth guard guess guest guide guilt guitar gun
habit hair half hall hand handle hang happen happy harbor hard harm harvest
hat hate have hazard he head heal health hear heart heat heaven heavy heel
height hello helmet help hence her herb here hero herself hide high highway
hill himself hint hip hire his history hit hobby hockey hold hole holiday
hollow holy home honest honor hook hope horizon horn horrible horse hospital
host hotel hour house how however huge human humor hundred hungry hunt
hurry hurt husband hybrid ice icon idea ideal identify idle ignore ill
image imagine immense impact imply import impose improve inch include income
index indian indoor industry infant infect inflame inform ingredient initial
injury inner input insect inside insight insist inspire install instance
instant instead insult intact intake integer intend intense interact interest
internal interpret interval interview into invent invest invite involve iron
island issue item itself jacket january jazz jeans jet jewel job join joke
journal journey joy judge juice july jump june junior junk just keen keep
kettle key kick kid kill kind king kiss kitchen knee knife knock know
label labor lack ladder lady lake lamp land landscape lane language lap
large laser last late laugh launch laundry law lawn lawsuit layer lazy
lead leaf league lean learn leather leave lecture left leg legal legend
leisure lemon lend length lens less lesson let letter level library license
lid life lift light like limb limit line link lion lip liquid list listen
liter little live load loan local locate lock log logic lonely long look
loose lord lose loss lot loud love low lower luck luggage lunch lung
machine mad magic mail main major make male mall manage manner many map
march margin marine mark market marriage mask mass master match material
math matter may mayor meal mean measure meat media medical meet melody melt
member memory mental mention menu mercy mere merit mess metal meter method
middle might mild mile milk mill mind mine minor minute miracle mirror
miss mission mist mix mobile mode model modern modest modify mom moment
money monitor month mood moon moral more morning most mother motion motor
mount mouse mouth move movie much mud multiple muscle museum music must
mutual myself mystery myth nail naked name narrow nation native nature
near neat neck need needle negative neglect neighbor neither nerve nest
net network never new news next nice night noble nobody nod noise none
noon nor normal north nose note nothing notice notion novel now nuclear
number nurse nut oak object oblige observe obtain obvious occasion occur
ocean october odd off offer office often oil old olympic on once one onion
online only open opera opinion opponent oppose optic option orange orbit
order organ origin other ought our ourselves out outcome outer outlet
outline output outside oven over overall owe own owner pace pack package
pad page pain paint pair palace pale palm pan panel panic paper parade
parent park part partner party pass past path patience patient pattern pause
pave pay peace peak peanut pear peasant pen penalty pencil people pepper
per perfect perform perhaps period permanent permit person pet phase phone
photo phrase piano pick picture piece pig pill pilot pink pioneer pipe
pitch place plain plan plane planet plant plastic plate platform play
player please pleasure plenty plot plus pocket poem poet point polar police
policy polish polite poll pond pool poor pop popular pork port pose
position positive possess possible post pot potato potential pound pour
powder power praise pray precise predict prefer premise premium prepare
presence present preserve president press pressure pretend pretty prevent
price pride priest prime prince print prior prison private prize probably
problem proceed process produce product profession professor profile profit
program progress project promise prompt proof proper property proposal
propose prospect protect proud prove provide public pudding pull pulp pulse
pump pupil pure purple purpose pursue push put puzzle qualify quality quarter
queen question quick quiet quit quite quota quote race rack radar radio
rage raid rail rain raise range rank rapid rare rate rather ratio raw
reach react read ready real realm rear reason rebel recall receive recent
recipe reckon record recover red reduce refer reform refuse regard region
regret regular reject relax release relevant relief religion rely remain
remark remember remind remote remove render rent repair repeat replace
reply report request require rescue research reserve resident resist resolve
resort resource respect respond rest restaurant restore restrict result
resume retain retire return reveal revenue review reward rice rich rid
ride rifle right rigid ring riot rise risk ritual rival river road roast
robot robust rock rocket role roll romantic roof rookie room root rope
rose rough round route row royal rub rude rug rule rum run rural rush
sacred sad safe sail salad salary sale salt same sample sanction sand
satisfy sauce save say scale scan scenario scene scheme scholar school
science scope score scout scrap screen screw script sea search season seat
second secret section secure see seed seek seem segment seize select self
sell send senior sense sentence separate sequence series serious serve
session set settle seven several severe sex shade shadow shake shall shame
shape share sharp she sheep sheet shelf shell shelter shift shine ship
shirt shock shoe shoot shop shore short shot should shoulder shout show
shower shrink shut shy sick side sigh sight sign signal silence silk silly
silver similar simple since sing single sink sir sister sit site six size
ski skill skin skirt sky slave sleep slice slide slight slim slip slope
slow small smart smell smile smoke smooth snake snap snow so soap soccer
social sock soda soft soil solar soldier solid solution solve some son
song soon sophisticated sorry sort soul sound soup source south space spare
speak special species speech speed spell spend sphere spill spin spirit
split spokesman sponsor spoon sport spot spread spring square stable staff
stage stair stake stand star stare start state station statue status stay
steady steak steal steel stem step stick still stir stock stomach stone
stop store storm story stove straight strain strange strap strategy stream
street strength stress stretch strict strike string strip stroke strong
structure struggle student studio study stuff stupid style subject submit
substance suburb succeed such sudden suffer sugar suggest suit summer sun
super supply support suppose supreme sure surface surge surprise surround
survey survive suspect sustain swap swear sweat sweep sweet swim swing
switch symbol symptom system table tactic tail take tale talent talk tall
tank tap tape target task taste tax tea teach team tear technical teen
telephone telescope tell temperature temple ten tend tennis tent term
terrible territory terror test text than thank that the theater their theme
then theory therapy therefore thick thief thin thing think third thirty
this thorough those though thought thousand threat three throat through
throw thumb thus ticket tide tie tight tile till time tin tiny tip tire
tired title to tobacco today toe together tomato tomorrow ton tone tongue
tonight too tool tooth top topic toss total touch tough tour toward towel
tower town toxic toy trace track trade traffic trail train transfer trap
travel tray treasure treat tree trend trial tribe trick trigger trim trio
trip troop trouble truck true truly trunk trust truth try tube tune tunnel
turn twelve twenty twice twin two type typical ugly ultimate unable unaware
uncle under undergo understand unemployment uniform union unique unit united
universe unknown unless unlike until unusual up upon upper upset urban urge
us use used useful user usual utility vacation valid valley value van
various vary vast vegetable vehicle vendor venture verb verdict version
very vessel veteran via victim victory video view village violate violence
virtual virus visible vision visit visual vital voice volume vote voter
voyage wage wait wake walk wall wander want war warm warn wash waste watch
water wave way wealth weapon wear weather web wedding week weigh weird
welcome well west wet what wheel when where which while whisper white who
whole whom whose why wide wife wild will win wind window wine wing winner
winter wipe wire wisdom wise wish with withdraw within without witness wolf
woman wonder wood word work worker world worry worse worship worth would
wound wrap wrist write wrong yard yeah year yell yellow yes yesterday yet
yield you young your youth zone zoo
`;

const BANK_B = `
actress address advance advantage adventure advertise advice advisor advocate
aircraft airline airport album alcohol alert algebra alien align alley alliance
allied allocate almond alphabet altitude aluminium always amateur amaze ambition
ambulance amount amused analysis analyst analyze ancestor anchor anecdote
angle angler animation ankle announcement annual antenna antique anxious apart
apartment apology apparent appeal appear apple appliance apply appoint approach
approve approximate architect archive area arena argue argument arise arrange
arrest arrive arrow article artificial artist ashamed aside asleep aspect
aspirin assault assembly assert assess asset assign assist associate assume
assure athlete atmosphere attach attack attempt attend attention attitude
attract audience author authority automatic autumn available average avoid
award aware awesome awkward background backward bacteria badge baggage bail
balance balcony bald ballot bamboo banana bandage bank banquet barber bargain
barrel barrier base bash basic basin basket bathrobe battery battle bayonet
beacon beard beast beat beautician beauty beaver become bedbug bedroom beef
beehive beetle befall before behave behalf behavior behind beige being belief
bell belly belong beloved below belt bench bend beneath benefit bent berry
beside besiege bestow bet betray better bewilder beyond bias bible bibliography
bicycle bid bill bind biography bird birth birthday biscuit bishop bite bitter
blade blame blank blanket blast blaze bleach bleed blend bless blind blink
blister block blonde blood bloom blossom blouse blow blunder blur blush board
boast boat body boil bold bolt bomb bond bone bonus book boost boot border
bore born borrow bosom boss botanical bother bottle bottom boulder bounce
bound bowl boxer boycott brace bracket brain branch brand brass brave breach
bread break breakfast breast breath breed breeze bribe brick bridal bridge
brief bright brilliant brim bring brisk broad broadcast broccoli broken bronze
brood brook broom brother brow brownie bruise brush brutal bubble bucket
buddy budget buffalo bug build bulb bulk bullet bump bunch bundle bunk burden
bureau burger burglar burial buried burn burst bury bus bush business busy
butler butter button buyer buzz bypass cabin cable cactus cafe cage cake
calculate calendar call calm camel camera camp campaign campus can canal
cancel candidate candle candy cane cannon canoe canvas cap capable capacity
capital capsule captain caption capture car caravan carbon card career careful
cargo carpet carrier carrot carry cart cartoon carve case cash casino casket
castle casual catalog catch cattle caught cause caution cave cease ceiling
celebrate cell cemetery cent center century ceremony certain chain chair chalk
champion chance channel chaos chapter character charge charity charm chart
chase chaste cheap check cheek cheer cheese chef chemical cherry chest chew
chicken chief child chill chime chimney chin chip chirp chocolate choice
choir choke choose chop chorus chosen chrome church churn cigarette cinema
circle circus citizen civil claim clam clamp clap clarify clash clasp class
classic clause claw clay clean clear clerk clever click client cliff climate
climb clinch cling clinic clip cloak clock clone close cloth cloud club clue
clumsy cluster clutch coach coal coarse coast coat coax code coffee cog
coil coin coincide cold collapse collar colleague collect collision colony
color comb combat combine comedy comfort comic command comment commerce common
commute compact company compare compass compel compete complain complete complex
complicate component compose compound comprise computer conceal concede concept
concern concert conclude concrete condemn condition conduct conference confess
confidence confident confine confirm conflict confuse congratulate congress
conjure connect conquer conscience conscious consensus consent conserve consider
consist constant constitute construct consult consume contact contain contemporary
content contest context continent contract contrary contrast contribute control
convenience convention conversation convert convince cook cookie cool cooperate
cope copy cord core cork corn corner corporate correct cost costume couch
cough could council counsel count counter county couple courage course court
cousin cover coverage coward crack cradle craft cram crane crash crater crawl
crazy cream create creature credit creek creep crew crib cricket crime crisis
criteria critic crop cross crouch crowd crown crucial crude cruel cruise crumb
crush cry crystal cultural culture cup cure curiosity curl current curtain
curve cushion custom cut cycle cyclone cylinder daily dairy damage damp dance
danger dare dark darling dart dash data database date daughter dawn dazzle
dead deadline deal dealer dear death debate debris debt decade decent decide
declare decline decorate decrease deep deer defeat defect defend defendant
deficiency deficit define definite degree delay delegate delete delicate delight
deliver demand democracy demonstrate dense dental deny depart department depend
deposit depression depth deputy derive descend describe desert deserve design
desirable desire desk despair despite destination destroy detail detect determine
develop device devil devote diagram diamond diary dice dictator die diesel
diet differ difficult dig digital dilemma dimension dine dinner dinosaur direct
dirt dirty disabled disadvantage disagree disappear disaster discipline discount
discover discuss disease disgrace disguise dish dismiss disorder display dispute
distance distinct distinguish distribute district disturb dive diverse divide
divorce dizzy doctor document dog doll dolphin domain domestic donate donkey
donor door dosage dose dot double doubt dove dozen draft drag drain drama
drastic draw dread dream dress drift drill drink drip drive drop drought
drown drudge drug drum drunk dry duck dude due duel dull duly dump dune
dusk dust dutch duty dwarf dwell dynamic each eager eagle ear early earn
earnest earth ease east easy eat ebony echo ecology economic edge edit
educate eerie effect efficient effort egg ego eight either elaborate elastic
elbow elder elect elegant element elephant elevate elevator eliminate elite
elsewhere email emanate embark embarrass embrace emerge emergency emit emotion
emphasis empire employ empty enable enact encounter end endure enemy energy
enforce engage engine engineer enhance enjoy enormous enough enrich enroll
ensure enter entertain enthusiasm entire entrance entry envelope episode equal
equation equip era erase erect errand error erupt escape escort essay essential
establish estate estimate ethics evaluate even event eventual ever every
evidence evil evoke evolve exact exaggerate examine example exceed excel
exchange excite excuse execute exercise exhaust exhibit exile exist exit exotic
expand expect expedition expense experience experiment expert expire explain
explode explore export expose express extend extensive external extra extreme
eye eyebrow eyelid fabric face facility fact factor factory faculty fade fail
faint fair faith fall false fame familiar famous fancy fantastic fare farm
farmer fascinate fashion fast fate father fatigue fault favor favorite fear
feasible feather feature federal fee feed feel fellow felt fence ferry fertile
festival fetch fever few fiber fiction field fierce fiery fifth fight figure
file fill film filter final finance find fine finger finish fire firm fiscal
fish fission fit fitness fix fixture flag flame flank flash flat flavor
flaw flee fleet flesh flex flight fling flip float flock flood floor flour
flow fluent fluid flush flutter fly foam focus fog foil fold follow fond
food fool foot football forbid force forecast forehead foreign forest forever
forge forget forgive fork form formal format former forth fortune forum forward
fossil foster foul found foundation fraction frame framework free freeze frequency
frequent fresh friction friend frighten fringe frog front frost frown frozen
fruit frustration fuel fulfill full fumble fund fundamental funeral fungus
funny fur furious furnace furnish further fury fuss future gadget gain galaxy
gallery gallop game gamble gap garage garbage garden garlic garment garnish
garter gasp gate gather gauge gaze gear gender gene general generate generous
genius genre gentle genuine geology gesture get ghost giant gift giggle gild
gill ginger giraffe girl give glad glance glare glass gleam glean glide
glimpse glint gloat global gloom glory gloss glove glow glue glut goal goat
goblet god gold golden golf gondola gone good goose gorilla gossip govern
gown grab grace grade gradually grain grand granite grant grape graph grasp
grass grateful grave gravel gravity graze great greed green greet grey grid
grief grievance grill grim grin grind grip grit groan grocery groom gross
ground group grove grow grudge grunt guarantee guard guess guest guide guild
guilt guilty guitar gulf gull gum gun gust gut guy gym habit hail hair
half hall halt ham hamburger hammer hamper hand handbag handle hang happen
happy harass harbor hard hardly harm harness harsh harvest hash haste hat
hatch hate haul haunt have hawk hazard head headline heal health heap hear
heart heat heaven heavy hedge heel height helicopter hell hello helmet help
helpful hen herb herd here heritage hero herring hesitate hidden hide high
highlight highway hike hill hinder hinge hint hip hire hiss history hit hitch
hobby hockey hoist hold hole hollow holy home honest honey honor hood hoof
hook hope horizon horn horror horse hose hospital host hot hotel hound hour
house hover howl huddle huge hug human humble humid humor hundred hung hunger
hunt hurdle hurry hurt husband hush hut hybrid hydrogen hygiene hymn ice
icon idea ideal identify identity idle idol ignore ill illegal illustrate
image imitate immediate immense immigrant impact impart impatient imperial
implement imply important impose impossible impress improve impulse inch incident
include income increase indeed index indicate indoor industry inevitable infant
infect inflame inflate influence inform ingredient inhabit inherit initial
inject injury ink inlet inner innocent input inquiry insect insert inside
insight insist inspect inspire install instant instead instinct instruct
instrument insult insurance intact intake integrity intend intense intent
interact interest interior internal interpret interrogate interrupt interval
interview intimate intimidate into intrigue introduce invent inventory invest
invite invoke involve iron ironic island isolate issue item itself ivory
jacket jaguar jail jam january jar jaw jazz jealous jean jelly jewel jeweler
job join joint joke jolly jolt journal journey joy judge juice jump junction
jungle junior junk jury just justice justify keen keep keg kennel kernel
kettle key kick kid kidney kill kilo kind kingdom kiss kit kitchen kite
kitten knee kneel knife knock knot know knowledge lab label labor lace lack
ladder lady lagoon lake lamb lame lamp lance land lane language lantern lap
lapse large laser lash last late laugh launch laundry lava law lawn lawsuit
lay layer lazy lead leaf leaflet league leak lean leap learn lease leather
leave lecture ledge leech leek left leg legal legend legion leisure lemon
lend length lens lentil leopard less lesson let letter level lever liability
liar liberal liberty library license lick lid lie life lifestyle lifetime
lift light lightning like limb limit limp line linger link lion lip liquid
list listen literal literary literature little live lively liver living load
loaf loan lobby lobster local locate lock lodge log logic lonely long loose
loot lord lorry lose loss lot loud lounge love lovely lover low lower loyal
luck luggage lumber lump lunar lunch lung lunge lurch lure lurk lush luster
luxury lyric machine mad magazine magic magistrate magnet maid mail main
maintain major make malice mall mambo manage mandate mane maneuver mango
manner manor manual manufacture many map maple marble march mare margin
marine mark market marriage married mask mass master match mate material
mathematics matter mattress mature maximum may mayor meadow meal mean meanwhile
measure meat mechanism medal media medical medicine medium meet melon melt
member membrane memo memorial memory menace mend mental mention menu mercantile
mercy mere merge merit merry mess message metal meter method metric middle
might migrant mild mile military milk mill millimeter mind mine mineral
miniature minimum minor minority mint minute miracle mirror misery misfortune
miss missile mission mistake misunderstand mix mixture moan mob mobile mode
model moderate modern modest modify module moist mold mole molecule moment
monarch money monitor monkey monster month mood moon moor moral morale more
moreover morning mortgage most mother motion motor motto mound mount mouse
mouth move movie mow much mud mug mule multiply mumble murder muscle museum
mushroom music musical must mutter mutual myself mysterious myth nail naked
name napkin narrate narrow nasty nation native natural nature near neat
necessarily neck need needle negative neglect negotiate neighbor neither nerve
nervous nest net network neutral never nevertheless new newspaper next nib
nice niche niece night nightmare nil nine nitrogen no noble nobody nod
noise nominal nominate none nonetheless nonsense nook noon nor normal north
northern nose notable note nothing notice notion novel november now nuclear
nuisance number numerous nurse nursery nut oak oath obey object obligate
oblige obscure observation observe obsess obtain obvious occasion occupied
occupy occur ocean october odor off offense offer office officer official
often oil old olive olympic omit once one oneself onion only onto open
opera operate opinion opponent opportunity oppose optic option opt or oral
orange orbit order ordinary organ organize origin original ornament orphan
other ought ounce our ourselves outcome outer outfit outlaw outline outlook
output outrage outright outside outskirts oval oven over overall overcome
overdue overhead overlook overnight overseas oversee owe owl own owner oxide
oxygen oyster pace pack package pact pad paddle page pagoda pail pain paint
pair palace pale palm pamphlet pan panel panic panorama pants paper parade
parallel parcel pardon parent park parking parliament part partial participate
particular partner party pass passage passenger passion past paste patch patent
path patience patient patrol patron pattern pause pavement paw pay payment
peace peak peanut pear peasant pebble pedal peddle peek peel peep peer peg
pen penalty pencil pendant penetrate pension people pepper per percent perfect
perform perfume perhaps period permanent permission permit perpetual person
personal personnel perspective persuade pessimist pest pet petition petrify
petrol petty pew phase phenomenon philosophy phone photo phrase physical physician
piano pick picnic picture piece pierce pig pigeon pile pill pilot pimple
pin pine pink pint pioneer pipe pit pitch pity pivot pizza place plain
plan plane planet plant plaster plastic plate platform plausible play player
playground plea plead pleasant please pleasure plenty pledge plot plug plunge
plural plus pocket poem poet poetry point poise poison polar pole police
policy polish polite political politician poll pollution pond pool poor pop
popular pore pork port portion pose position positive possess possibility
possible post postage postal postcard poster postpone pot potato potential
pouch pound pour poverty powder power practical practice praise prayer preach
precaution precede precious precise predator predecessor predict predominant prefer
pregnancy pregnant prejudge premise premium preoccupation preparation prepare
prescribe presence present preserve president press pressure pretend pretty
prevail prevent preview previous price prick pride priest primarily primary
prime prince principal print prior prison privacy private prize probability
probable probe problem procedure proceed process produce product profession
professional professor profile profit program progress project prolong promise
prompt pronounce proof proper property proportion proposal propose prospect
prosper protect proud prove provide province prudence prune psychology public
publication publicity publish pudding puddle puff pull pulp pulse pump punch
punctual punish pupil purchase pure purge purity purple purpose purse pursue
push put puzzling pyramid quack quail quaint quake qualify quality quantity
quarrel quarter queen query quest question queue quick quiet quilt quit quite
quota quotation quote rabbit raccoon race rack radar radio radius rag raid
rail rain raise rally ramp ranch random range rank ransom rape rapid rare
rash rasp rate rather ratio ration rattle ravage raven raw ray razor reach
react reaction read ready real realm reap rear rearrange reason reasonable
rebel rebuild recall receipt receive recent recess recipe reciprocal recite
reckon reclaim recognize recommend reconcile record recount recover rectangle
recur recycle red redeem reduce reed reef reel refer refine reflect reform
refreshment refrigerator refuge refuse regard region register regret regular
regulate rehabilitate rehearse reign rein reinforce reject rejoice relate
relation relative relax relay release relevant relief relieve religion reluctant
rely remain remark remedy remember remind remote removal remove render renew
renounce rent repair repeal repeat repel repent replace reply report represent
reproach reproduce reptile republic request require rescue research resemblance
reservation reserve reservoir reset reside residue resign resist resolution
resolve resort resource respect respond responsibility rest restaurant restore
restrict result resume retail retain retire retreat retrieve return reveal
revelation revenge revenue reverse review revise revival revive revolt reward
rheumatism rhyme rhythm ribbon rice rich ride ridge ridiculous rifle right
rigid rigor rim ring rinse riot ripe rise risk ritual rival river rivet
road roam roar roast rob robe robust rock rocket rod role roll roof rookie
room root rope rose rosy rot rough round route routine row royal rubbish
ruby rude rug rugged ruin rule rumor rump run runway rural rush rust rustle
ruthless rye sabotage sack sacred sacrifice sad saddle safe safeguard sail
saint sake salad salary sale salmon salon salt salute salvage same sample
sanction sanctity sand sane sanguine sanitary sapphire sarcasm sardine satellite
satisfaction saturday sauce saucer save savings say scale scalp scan scar
scarce scare scatter scene scenery scent schedule scheme scholar school science
scientific scientist scissors scold scope scorch score scorn scout scrap
scratch scream screen screw scribble script scrub sculpt sea seal seam
search season seat secede seclude second secrecy secret secretary section
sector secure sedan seed seek seem segment segregate seize seldom select
self sell semester seminar senior sense sensible sensitive sentence separate
september sequence serene serial series serious sermon servant serve session
set settle sever several severe sew sex shade shaft shake shallow shame
shampoo shape share shark sharp shatter shave shawl shear shed sheep sheet
shelf shell shelter shepherd sheriff shield shift shine ship shiver shock
shoe shoot shop shore short shot should shoulder shout shove show shower
shred shrewd shriek shrill shrimp shrine shrink shroud shrug shuffle shun
shut shutter shy sibling sick side siege sieve sift sigh sight sign signal
signature significance significant silence silk silly silver similar simple
simplify sin since singe singer single sink sip sir siren sister sit site
situate six size skate sketch ski skid skill skin skirt skull sky slab
slack slam slang slant slap slash slate slave sled sleep slender slice slick
slide slight slim slime sling slip slit slogan slope slot sloth slow slug
slumber slump slur slut sly smack small smart smash smear smell smile smirk
smite smith smoke smooth smother smudge snack snail snake snap snare snarl
snatch sneak sneer sneeze snicker sniff snide snipe snitch snoop snooze snore
snorkel snort snout snow snug soak soap soar sob sober soccer social society
sock sodium sofa soft soggy soil solar soldier sole solid solitary solo
solution solve somber somebody somehow someone something sometimes son song
soon soot soothe sophisticated sorrow sorry sort soul sound soup sour source
south southern souvenir sovereign sow space spade span spare spark sparrow
sparse spasm spawn speak spear special species specific specimen speck spectacle
speech speed spell spend sphere spice spider spike spill spin spine spiral
spirit spiritual spit spite splash splendid split spoil spoke sponsor spook
spool spoon sport spot spouse spout sprain sprawl spray spread spring sprinkle
sprout spruce spur spy squad squall square squash squat squeak squeal squeeze
squid squint squirm squirrel stab stability stable stack stadium staff stage
stagger stain stair stake stale stalk stall stamp stand staple stare stark
start state station statue status stay steady steak steal steam steel steep
steer stem step stereo stern stew stick stiff still stimulate sting stink
stipend stir stitch stock stomach stone stoop stop store storm story stout
stove straight strain strand strap straw stray streak stream street strength
stress stretch strew strict stride strike string strip strive stroke stroll
strong structure struggle stubborn student studio study stuff stumble stump
stun stunt stupid stupidity style stylish subject subjugate sublime submarine
submit subordinate substance substitute subtle suburb succeed success such sudden
suffer sufficient sugar suggest suicide suit suitable sulk sum summary summer
sun sunny sunset super supermarket supplement supply support suppose supreme
surcharge sure surface surge surgery surmise surpass surprise surrender surround
survey survival survive suspect suspend sustain swagger swallow swamp swap
swarm swear sweat sweep sweet swell swept swift swim swindle swing swipe
swirl switch swivel sword syllable symbol symmetry sympathy symptom synchronize
syndrome synthesis syrup system table tackle tactic tag tail tailor taint
take tale talent talk tall tame tamper tan tang tango tank tanker tap tape
target tariff tarry task taste tattoo taunt tavern tax taxi tea teach team
tear tease technical technique teddy teenager teem teenage tell temper
temperature temple tempt ten tenant tend tendency tennis tense tent term
terminate terrace terrible territory terror test testicle testify text thank
thaw theater theft theme then theoretical theory therapy therefore thermometer
thesis thick thief thigh thin thing think third thirst thirteen thirty thorn
thorough thought thousand thread threat three thrill thrive throat throne
throng throttle through throw thrust thumb thump thunder thwart thwarted
ticket tide tidy tie tier tight tile till tilt timber time timid tin tinge
tint tiny tip tire tissue title toast tobacco today toddle toe toffee together
toil toilet token tolerate toll tomato tomb tomorrow ton tone tongs tongue
tonight tonne too tool tooth top topic topple torch torment tornado torrent
torture toss total touch tough tour tournament tow toward towel tower town
toxic toy trace track trade traditional traffic tragedy trail train trait
traitor tramp trample trance transaction transfer transform transient translate
transmit transpire transport trap trash travel tray tread treasure treat
treaty tree tremble trench trend trial triangle tribe trick trigger trim
trio trip triumph trivial troop trouble trousers trout truce truck true
truly trumpet trunk trust truth try tsar tub tube tuck tuft tug tuip tuition
tulip tumble tumor tune tunic tunnel turkey turn turquoise turtle tutor
twelfth twelve twenty twice twig twin twine twinkle twirl twist two type
typical tyrant ugly ulcer ultimate umbrella unable unaccountable unaccustomed
unadvised unanimous unarmed unashamed unasked unassisted unattainable unattended
unattractive unavoidable unaware unbaked unbaptized unbearable unbeaten unbecoming
unbecomingly unbeheld unbelief unbeliever unbelievable unbeloved unbend unbending
`;

export function isWord(candidate) {
  return WORD_SET.has(candidate.toLowerCase());
}

export function randomWord(rng, minLen, maxLen) {
  const pool = WORD_LIST.filter((w) => w.length >= minLen && w.length <= maxLen);
  return pool[Math.floor(rng() * pool.length)];
}

const BANK_C = `
ace act add ado ads age ago aid ail aim air ale all alp also alto alum ama
amp an and angle ant ape app apt arc are ark arm art ash ask asp ass at ate
awe awl axe aye bab bad bag bah ban bar bas bat bay be beam bean bed bee beg
bel ben bet bey bib bid big bin bio bird bit biz boa bob bod bog boil bold
bolt bomb bond bone bong book boom boon boot bop bore born boss bot both bow
box boy bra bud bug bum bun bung buns bunt buoy bus bush bust busy but buy
bye cab cad cag cam can cap car cat caw cay cob cod cog col con cop cor cos
cot cow coy coz crab crew crib crop crow cry cub cue cul cum cup cur curb curd
cure curl cut cute dab dad dag dam dan dap dare dark darn dart dash data date
daw day daze deacon dead deaf deal dean dear dearth death debt deck deed deem
deep deer defy deja deke dele dell delt demo den denim dental deny depo dept
derby derv desk detach detail deter detour deuce dev dew dewy dex dial diary
dias dice dich dick dict dido die died diel diem diet dig dike dill dime din
ding dink dino dint dip dire dirk dirt dish disk dismal dismiss dispatch
display ditch ditto dive diva dive do doc dock doctor doe does dog doge dogma
dojo doll dollop dolphin domain dome don done donor doom door dopamine dor
dorm dose doss dot dote doth double doubt dough douse dove dovish dowel down
dowse dox doze dozen drab drag drain drake drama drank drape draw dread dream
dregs dress drew drib dried drier dries drift drill drily drink drip drive
droll drone drool droop drop drops dross drought drove drown drowse drub drug
drum drunk dry dryad dryly dual dub duck duct dude duel duet dug duke dull
duly dumb dump dune dung dunk duo dup dupe duple duration during dusk dust
dutch dutiable duties duty dwarf dwell dwelt dye dyed dyeing dyer dyes dying
dynamic dynasty each eager eagle eagre ear earl earn ears earth ease easel
easily east easy eat eater ebon ebony ecclesia echo eclipse ecology economy
ecru ecstasy ecto ecu edda eddy eden edge edit editor educe eerie eery eff
efface effect effendi effete effort effigy efflux effuse effused effusing
eft eftsoon eftsoons egad egal egalite egest egesta egg eggnog eggplant eggs
eggshell egis ego egotism egret egypt eh eider eiderdown eight eigne eikon
eink eire eisel eiselweiss eiswein eisteddfod either ejective ejector eke eked
ekes eking ekistic ekistics ekka ekkas ektara eku ekuele ekuele eky ekyd
`;

const WORD_SET = new Set(
  (BANK_A + BANK_B + BANK_C)
    .split(/\s+/)
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w.length >= 3),
);
const WORD_LIST = [...WORD_SET];
