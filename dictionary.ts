/* Large offline dictionary for Tenth Vault — no internet needed.
   Compact rows: word|partOfSpeech|simpleMeaning|hindiMeaning|example|pronunciation(optional)
   Covers Class 10 Science, Maths, Social Science and English vocabulary,
   plus the everyday words in dictionaryWords.ts. */
import { RAW_EVERYDAY } from "./dictionaryWords";
import { RAW_MORE } from "./dictionaryMore";

export type OfflineEntry = {
  word: string; pos: string; meaning: string; example: string; hindi: string; pron: string;
};

const RAW_SUBJECTS = `
motion|n|the act of moving or changing position with time|गति / चाल|The motion of a bus is described by its speed and direction.|MOH-shun
velocity|n|speed of an object in a particular direction|वेग|The velocity of the car is 40 km/h towards the north.|vuh-LOS-i-tee
acceleration|n|the rate of change of velocity with time|त्वरण|A falling stone shows acceleration due to gravity.|ak-sel-uh-RAY-shun
force|n|a push or pull that can change motion or shape|बल|We apply force to push a trolley.|fors
energy|n|the ability to do work|ऊर्जा|Food gives us energy to work and play.|EN-ur-jee
gravity|n|the force that attracts objects towards the earth|गुरुत्वाकर्षण|Gravity keeps us on the ground.|GRAV-i-tee
friction|n|a force that opposes motion between surfaces in contact|घर्षण|Friction helps us walk without slipping.
mass|n|the amount of matter in an object|द्रव्यमान|The mass of this stone is 2 kilograms.
weight|n|the force with which the earth attracts an object|भार / वज़न|Your weight is less on the moon.
speed|n|distance travelled in unit time|चाल / गति|The speed of the train is 80 km/h.
distance|n|the length between two points|दूरी|The distance between home and school is 2 km.
displacement|n|the shortest distance from start to end in a direction|विस्थापन|After one full round, displacement is zero.
momentum|n|mass multiplied by velocity of a moving object|संवेग|A heavy truck has large momentum.
inertia|n|the tendency of an object to resist change in its state|जड़त्व|Due to inertia, passengers fall forward when a bus stops.
pressure|n|force acting per unit area|दाब|Sharp knives exert more pressure.
density|n|mass per unit volume of a substance|घनत्व|Iron has more density than wood.
volume|n|the space occupied by an object|आयतन|Find the volume of this cube.
temperature|n|the degree of hotness or coldness|तापमान|The temperature today is 35 degrees.
heat|n|energy transferred due to temperature difference|ऊष्मा|Heat flows from hot to cold objects.
light|n|energy that helps us see objects|प्रकाश|Light travels in a straight line.
reflection|n|the bouncing back of light from a surface|परावर्तन|Reflection in a plane mirror forms a virtual image.
refraction|n|the bending of light when it passes from one medium to another|अपवर्तन|Refraction makes a pencil in water look bent.|ri-FRAK-shun
lens|n|a transparent material that bends light to form images|लेंस|A convex lens is used in a magnifying glass.
prism|n|a transparent solid that splits white light into colours|प्रिज़्म|A prism splits sunlight into seven colours.
spectrum|n|the band of seven colours formed by splitting light|स्पेक्ट्रम|The spectrum has violet to red colours.
shadow|n|a dark area formed when light is blocked|छाया|The tree casts a long shadow.
electricity|n|a form of energy due to movement of electric charge|विद्युत / बिजली|Electricity flows when the circuit is complete.|i-lek-TRIS-i-tee
current|n|the rate of flow of electric charge|विद्युत धारा|Current is measured in amperes.
voltage|n|the potential difference that pushes current in a circuit|वोल्टेज|The battery provides a voltage of 6 volts.
resistance|n|the property that opposes flow of current|प्रतिरोध|A longer wire has more resistance.
circuit|n|a closed path through which current flows|परिपथ|Complete the circuit to light the bulb.
conductor|n|a material that allows heat or electricity to pass|चालक|Copper is a good conductor.
insulator|n|a material that does not allow electricity to pass easily|कुचालक|Rubber is an insulator.
magnet|n|an object that attracts iron and similar materials|चुंबक|A magnet attracts iron nails.
magnetism|n|the force by which a magnet attracts or repels|चुंबकत्व|Magnetism helps a compass point north.
compass|n|an instrument used to find direction|दिक्सूचक|The compass needle points north.
sound|n|vibrations that we hear through ears|ध्वनि|Sound needs a medium to travel.
vibration|n|rapid back-and-forth movement|कंपन|Vibration of strings produces sound.
frequency|n|the number of vibrations in one second|आवृत्ति|Frequency is measured in hertz.
wavelength|n|the distance between two similar points of a wave|तरंगदैर्घ्य|Red light has a longer wavelength.
amplitude|n|the maximum displacement of a vibrating particle|आयाम|Loud sound has large amplitude.
wave|n|a disturbance that carries energy|तरंग|Waves carry energy across water.
work|n|force multiplied by displacement in its direction|कार्य|Work is done when a box is pushed.
power|n|the rate of doing work|शक्ति|Power is measured in watts.
kinetic|adj|related to motion|गतिज|A moving ball has kinetic energy.
potential|adj|stored and ready to be used|स्थितिज|Water in a dam has potential energy.
mechanical|adj|related to machines or motion|यांत्रिक|Mechanical energy is sum of kinetic and potential energy.
thermal|adj|related to heat|तापीय|Thermal energy increases on heating.
solar|adj|related to the sun|सौर|Solar panels use sunlight.
nuclear|adj|related to the nucleus of an atom|परमाणु|Nuclear energy is released in reactors.
renewable|adj|able to be replaced naturally and not used up|नवीकरणीय|Solar energy is a renewable source of power.|ri-NYOO-uh-bul
fossil|n|remains of ancient plants and animals in rocks|जीवाश्म|Coal is a fossil fuel.
fuel|n|a substance burnt to produce energy|ईंधन|Petrol is a fuel for cars.
coal|n|a black fossil fuel formed from ancient plants|कोयला|Coal is used in thermal power plants.
petroleum|n|a dark oil found underground used as fuel|पेट्रोलियम|Petrol and diesel come from petroleum.
mirror|n|a polished surface that forms images by reflection|दर्पण|A concave mirror is used by dentists.
convex|adj|curving outwards|उत्तल|A convex lens converges light.
concave|adj|curving inwards|अवतल|A concave mirror can form a real image.
focal|adj|related to the focus of a lens or mirror|फोकस संबंधी|The focal length of this lens is 10 cm.
image|n|a picture formed by light rays|प्रतिबिंब|The image in a plane mirror is virtual.
virtual|adj|formed where rays appear to meet, not real|आभासी|A plane mirror forms a virtual image.
real|adj|actually existing or formed by actual meeting of rays|वास्तविक|A concave mirror can form a real image.
transparent|adj|allowing light to pass clearly|पारदर्शी|Glass is transparent.
opaque|adj|not allowing light to pass|अपारदर्शी|Wood is opaque.
translucent|adj|allowing some light to pass|पारभासी|Butter paper is translucent.
atom|n|the smallest particle of an element|परमाणु|An atom has protons, neutrons and electrons.
molecule|n|a group of two or more atoms joined together|अणु|A water molecule has two hydrogen atoms.
element|n|a pure substance made of one type of atom|तत्व|Oxygen is an element.
compound|n|a substance formed by combining two or more elements|यौगिक|Water is a compound of hydrogen and oxygen.
mixture|n|two or more substances mixed without chemical change|मिश्रण|Air is a mixture of gases.
acid|n|a substance that tastes sour and turns blue litmus red|अम्ल|Hydrochloric acid is a strong acid.
base|n|a substance that turns red litmus blue|क्षार|Soap solution is a base.
alkali|n|a base that dissolves in water|क्षार|Sodium hydroxide is an alkali.
salt|n|a compound formed by reaction of acid and base|लवण / नमक|Common salt is sodium chloride.
metal|n|an element that is shiny and conducts heat and electricity|धातु|Iron is a metal.
nonmetal|n|an element that is not a metal|अधातु|Sulphur is a nonmetal.
carbon|n|an element found in all living things and fuels|कार्बन|Diamond is a form of carbon.
oxygen|n|a gas needed for breathing and burning|ऑक्सीजन|Plants release oxygen.
hydrogen|n|the lightest gas, which burns easily|हाइड्रोजन|Hydrogen is used as a fuel.
nitrogen|n|a gas that forms most of the air|नाइट्रोजन|Nitrogen helps plants grow.
iron|n|a strong metal used for making tools and bridges|लोहा|Iron rusts in moist air.
copper|n|a reddish metal used in electric wires|ताँबा|Copper wires carry current.
zinc|n|a metal used to coat iron and prevent rusting|जस्ता|Zinc coating protects iron.
aluminium|n|a light metal used for utensils and foils|एल्युमिनियम|Aluminium foil wraps food.
gold|n|a precious yellow metal|सोना|Gold is used in jewellery.
silver|n|a precious white metal|चाँदी|Silver conducts electricity very well.
reaction|n|a process in which substances change into new substances|अभिक्रिया|Burning is a chemical reaction.
oxidation|n|gain of oxygen or loss of electrons in a reaction|ऑक्सीकरण|Oxidation of iron causes rusting.
reduction|n|loss of oxygen or gain of electrons in a reaction|अपचयन|Reduction removes oxygen from an oxide.
corrosion|n|slow destruction of a metal by air and moisture|संक्षारण|Painting prevents corrosion.
rust|n|reddish-brown coating formed on iron|जंग|Rust weakens iron objects.
catalyst|n|a substance that speeds up a reaction without being used up|उत्प्रेरक|A catalyst makes the reaction faster.
solution|n|a uniform mixture of solute in a solvent|विलयन|Salt solution is made by dissolving salt in water.
solute|n|the substance that dissolves in a solvent|विलेय|Salt is the solute in salt solution.
solvent|n|the substance in which a solute dissolves|विलायक|Water is called the universal solvent.
concentration|n|the amount of solute in a given amount of solution|सांद्रता|Higher concentration means more solute.
evaporation|n|change of liquid into vapour at the surface|वाष्पीकरण|Evaporation cools the surface.
condensation|n|change of vapour into liquid on cooling|संघनन|Condensation forms dew drops.
melting|n|change of solid into liquid on heating|पिघलना|Melting of ice gives water.
boiling|n|rapid change of liquid into vapour at boiling point|उबलना|Boiling water forms steam.
freezing|n|change of liquid into solid on cooling|जमना|Freezing of water forms ice.
solid|n|a state of matter with fixed shape and volume|ठोस|Ice is a solid.
liquid|n|a state of matter with fixed volume but no fixed shape|द्रव|Water is a liquid.
gas|n|a state of matter with no fixed shape or volume|गैस|Oxygen is a gas.
vapour|n|the gaseous form of a liquid|वाष्प|Water vapour rises from hot tea.
crystal|n|a solid with a regular geometric shape|क्रिस्टल|Salt forms white crystals.
periodic|adj|happening again at regular intervals|आवर्ती|Elements are arranged in the periodic table.
valence|n|the combining capacity of an element|संयोजकता|The valence of oxygen is two.
electron|n|a negatively charged particle in an atom|इलेक्ट्रॉन|Electrons move around the nucleus.
proton|n|a positively charged particle in the nucleus|प्रोटॉन|Protons decide the element.
neutron|n|a particle in the nucleus with no charge|न्यूट्रॉन|Neutrons add mass to the atom.
nucleus|n|the central part of an atom or cell|केंद्रक|The nucleus controls the cell.
ion|n|an atom or group with electric charge|आयन|Sodium forms a positive ion.
bond|n|a force that holds atoms together|बंध|Atoms form bonds to make molecules.
formula|n|a rule or expression using symbols|सूत्र|The formula of water is H2O.
indicator|n|a substance that changes colour in acid or base|सूचक|Litmus is a natural indicator.
litmus|n|a dye used to test acids and bases|लिटमस|Blue litmus turns red in acid.
neutralization|n|reaction of an acid with a base to form salt and water|उदासीनीकरण|Neutralization is used to treat acidic soil.
decomposition|n|breaking of a compound into simpler substances|अपघटन|Decomposition of limestone gives quicklime.
combination|n|joining of substances to form one product|संयोजन|Combination of hydrogen and oxygen forms water.
combustion|n|burning of a substance in oxygen|दहन|Combustion of coal gives heat.
plastic|n|a synthetic material that can be moulded|प्लास्टिक|Avoid single-use plastic.
fibre|n|a thin thread-like material|रेशा|Cotton is a natural fibre.
cell|n|the smallest structural and functional unit of life|कोशिका|The cell is the basic unit of life.|sel
tissue|n|a group of similar cells doing a particular function|ऊतक|Muscle tissue helps in movement.|TISH-oo
organ|n|a part of the body made of tissues doing a special job|अंग|The heart is an organ.
organism|n|a living thing such as a plant or animal|जीव|Every organism needs food.
photosynthesis|n|the process by which green plants make food using sunlight|प्रकाश संश्लेषण|Photosynthesis takes place in leaves.|foh-toh-SIN-thuh-sis
respiration|n|the process of releasing energy from food in cells|श्वसन|Respiration releases energy for growth.|res-puh-RAY-shun
nutrition|n|the process of taking and using food|पोषण|Good nutrition keeps us healthy.
digestion|n|breaking down of food into simpler substances|पाचन|Digestion begins in the mouth.
circulation|n|movement of blood around the body|परिसंचरण|The heart helps in circulation of blood.
excretion|n|removal of waste products from the body|उत्सर्जन|Kidneys help in excretion.
reproduction|n|production of new organisms of the same kind|प्रजनन|Reproduction continues the species.
heredity|n|passing of traits from parents to children|आनुवंशिकता|Heredity decides many features.
evolution|n|slow change in organisms over many generations|क्रमविकास|Evolution explains how species change.
chromosome|n|thread-like structure in the nucleus carrying genes|गुणसूत्र|Humans have 46 chromosomes.
gene|n|a unit of heredity that controls a trait|जीन|A gene controls eye colour.
protein|n|a nutrient needed for growth and repair|प्रोटीन|Dal and milk are rich in protein.
vitamin|n|a nutrient needed in small amounts for health|विटामिन|Vitamin C prevents scurvy.
enzyme|n|a substance that speeds up reactions in the body|एंज़ाइम|Enzymes help in digestion.
hormone|n|a chemical messenger produced by glands|हार्मोन|Insulin is a hormone.
nerve|n|a fibre that carries messages in the body|तंत्रिका|Nerves carry signals to the brain.
brain|n|the organ that controls thinking and the body|मस्तिष्क|The brain is protected by the skull.
heart|n|the organ that pumps blood|हृदय|The heart beats about 72 times a minute.
lung|n|an organ used for breathing|फेफड़ा|We have two lungs.
kidney|n|an organ that filters blood and makes urine|गुर्दा|Kidneys remove waste from blood.
liver|n|a large organ that makes bile and stores food|यकृत|The liver helps in digestion.
stomach|n|the organ where food is partly digested|पेट / आमाशय|Food stays in the stomach for some hours.
intestine|n|the long tube where food is absorbed|आंत|Nutrients are absorbed in the intestine.
blood|n|the red liquid that flows in our body|रक्त|Blood carries oxygen to cells.
bone|n|a hard part of the skeleton|हड्डी|Bones support our body.
muscle|n|tissue that contracts to produce movement|मांसपेशी|Muscles help us move.
skin|n|the outer covering of the body|त्वचा|Skin protects the body.
eye|n|the organ used for seeing|आँख|We see with our eyes.
ear|n|the organ used for hearing|कान|We hear with our ears.
plant|n|a living organism that usually makes its own food|पौधा|Water the plant daily.
root|n|the part of a plant that grows underground|जड़|Roots absorb water from soil.
stem|n|the part of a plant that supports leaves|तना|The stem carries water to leaves.
leaf|n|the flat green part of a plant|पत्ता|Leaves prepare food for the plant.
flower|n|the colourful reproductive part of a plant|फूल|The rose flower smells sweet.
seed|n|the part of a plant from which a new plant grows|बीज|Sow the seed in moist soil.
fruit|n|the part of a plant containing seeds|फल|Mango is a juicy fruit.
pollen|n|fine powder produced by flowers for reproduction|पराग|Bees carry pollen from flower to flower.
germination|n|the growth of a seed into a young plant|अंकुरण|Germination needs water and air.
habitat|n|the natural home of a plant or animal|आवास|The forest is the habitat of tigers.
ecosystem|n|living organisms and their environment together|पारिस्थितिकी तंत्र|A pond is an ecosystem.
environment|n|the natural world around us|पर्यावरण|We must protect the environment.|in-VY-run-munt
pollution|n|presence of harmful substances in air, water or land|प्रदूषण|Air pollution affects our health.
species|n|a group of similar organisms that can breed together|प्रजाति|There are many species of birds.
adaptation|n|a feature that helps an organism survive|अनुकूलन|Thick fur is an adaptation to cold.
predator|n|an animal that hunts other animals|शिकारी|The lion is a predator.
prey|n|an animal hunted by another animal|शिकार|The deer is prey for the tiger.
bacteria|n|very small single-celled organisms|जीवाणु|Some bacteria help make curd.
virus|n|a tiny germ that causes diseases like flu|विषाणु|A virus causes the common cold.
fungus|n|an organism like mushroom or mould|कवक|Fungus grows on stale bread.
disease|n|an illness of the body|रोग|Cleanliness prevents disease.
immunity|n|the ability of the body to fight disease|रोग प्रतिरोधक क्षमता|Vaccines increase immunity.
vaccine|n|a substance given to protect against a disease|टीका|Polio vaccine protects children.
health|n|the state of being well in body and mind|स्वास्थ्य|Health is wealth.
hygiene|n|practices that keep us clean and healthy|स्वच्छता|Good hygiene prevents illness.
growth|n|increase in size or development|वृद्धि|Growth needs proper food.
chlorophyll|n|the green pigment in leaves that traps sunlight|क्लोरोफिल|Chlorophyll makes leaves green.
stomata|n|tiny pores on leaves for exchange of gases|रंध्र|Stomata open during the day.
xylem|n|tissue that carries water in plants|जाइलम|Xylem carries water from roots.
phloem|n|tissue that carries food in plants|फ्लोएम|Phloem transports food to all parts.
reflex|n|a sudden automatic response to a stimulus|प्रतिवर्त|Pulling hand from fire is a reflex.
stimulus|n|a change that causes a response|उद्दीपन|Light is a stimulus for the eye.
gland|n|an organ that produces useful substances|ग्रंथि|Salivary glands produce saliva.
artery|n|a blood vessel carrying blood away from the heart|धमनी|Arteries carry oxygen-rich blood.
vein|n|a blood vessel carrying blood to the heart|शिरा|Veins bring blood back to the heart.
capillary|n|a very thin blood vessel|केशिका|Exchange of gases occurs in capillaries.
neuron|n|a nerve cell that carries messages|तंत्रिका कोशिका|A neuron has a long axon.
algebra|n|the branch of Maths using letters for unknown numbers|बीजगणित|In algebra, x can represent an unknown number.|AL-juh-bruh
geometry|n|the branch of Maths dealing with shapes and sizes|ज्यामिति|Geometry helps us study triangles and circles.
arithmetic|n|the branch of Maths dealing with numbers and operations|अंकगणित|Arithmetic includes addition and subtraction.
number|n|a value used for counting or measuring|संख्या|Seven is a prime number.
integer|n|a whole number, positive, negative or zero|पूर्णांक|-3 is an integer.
fraction|n|a part of a whole, written as numerator upon denominator|भिन्न|One-half is a fraction.|FRAK-shun
decimal|n|a number with a decimal point|दशमलव|3.5 is a decimal number.
percentage|n|a fraction with denominator 100|प्रतिशत|She scored 90 percentage marks.
ratio|n|comparison of two quantities by division|अनुपात|The ratio of 2 to 4 is 1 to 2.
proportion|n|equality of two ratios|समानुपात|2:4 and 3:6 are in proportion.
equation|n|a statement showing two expressions are equal|समीकरण|Solve the equation to find x.|i-KWAY-zhun
polynomial|n|an algebraic expression with terms having whole-number powers|बहुपद|x squared plus 3x plus 2 is a polynomial.|pol-ee-NOH-mee-ul
quadratic|adj|related to an equation whose highest power is two|द्विघात|A quadratic equation has two roots.|kwod-RAT-ik
linear|adj|related to a straight line or power one|रैखिक|A linear equation has degree one.
variable|n|a letter representing a changing or unknown value|चर|In 2x, x is a variable.
constant|n|a fixed value that does not change|अचर|In x plus 5, 5 is a constant.
coefficient|n|the number multiplied with a variable|गुणांक|In 7x, 7 is the coefficient.
exponent|n|the power to which a number is raised|घातांक|In 2 to the power 3, 3 is the exponent.
power|n|repeated multiplication of a number|घात|2 to the power 3 equals 8.
root|n|a value that gives the number when multiplied by itself|मूल|The square root of 9 is 3.
square|n|a shape with four equal sides and right angles|वर्ग|All sides of a square are equal.
cube|n|a solid with six equal square faces|घन|A dice is a cube.
triangle|n|a closed figure with three sides|त्रिभुज|Angles of a triangle add up to 180 degrees.|TRY-ang-gul
circle|n|a round shape with all points at equal distance from centre|वृत्त|Draw a circle with a compass.
circumference|n|the distance around a circle|परिधि|Circumference of a circle is 2 pi r.|sur-KUM-fuh-runs
diameter|n|a line through the centre joining two points of a circle|व्यास|Diameter is twice the radius.
radius|n|distance from centre to any point on a circle|त्रिज्या|The radius of this circle is 7 cm.
chord|n|a line joining two points on a circle|जीवा|Diameter is the longest chord.
tangent|n|a line touching a circle at exactly one point|स्पर्श रेखा|A tangent is perpendicular to the radius.
angle|n|the space between two lines meeting at a point|कोण|A right angle measures 90 degrees.
parallel|adj|always at the same distance, never meeting|समांतर|Railway tracks are parallel.
perpendicular|adj|meeting at a right angle|लंबवत|The wall is perpendicular to the floor.
polygon|n|a closed figure with many straight sides|बहुभुज|A pentagon is a polygon.
quadrilateral|n|a polygon with four sides|चतुर्भुज|A rectangle is a quadrilateral.
rectangle|n|a quadrilateral with opposite sides equal and right angles|आयत|Area of rectangle is length into breadth.
rhombus|n|a quadrilateral with all sides equal|समचतुर्भुज|Diagonals of a rhombus bisect each other.
trapezium|n|a quadrilateral with one pair of parallel sides|समलंब|Find the area of the trapezium.
parallelogram|n|a quadrilateral with opposite sides parallel|समांतर चतुर्भुज|Opposite angles of a parallelogram are equal.
symmetry|n|balanced similarity on both sides of a line|सममिति|A square has four lines of symmetry.
congruence|n|exact equality of shape and size|सर्वांगसमता|Congruence means figures overlap exactly.
similarity|n|same shape but different size|समरूपता|Similar triangles have equal angles.
theorem|n|a statement proved to be true in Maths|प्रमेय|Pythagoras theorem is very useful.
proof|n|logical steps showing a statement is true|प्रमाण|Write the proof step by step.
graph|n|a diagram showing relation between quantities|ग्राफ|Draw the graph of the equation.
coordinate|n|numbers that fix the position of a point|निर्देशांक|The coordinate of the point is (2, 3).
axis|n|a fixed line used for measurement in a graph|अक्ष|The x-axis is horizontal.
slope|n|the steepness of a line|ढाल|Slope shows how fast y changes.
probability|n|the measure of how likely an event is|प्रायिकता|Probability of heads is one-half.|prob-uh-BIL-i-tee
statistics|n|the study of collecting and analysing data|सांख्यिकी|Statistics helps us find averages.
mean|n|the average of given numbers|माध्य|Mean of 2, 4 and 6 is 4.
median|n|the middle value of arranged data|माध्यिका|Median divides data into two halves.
mode|n|the value occurring most often in data|बहुलक|Mode of 2,2,3 is 2.
data|n|facts and numbers collected for study|आंकड़े|Collect data from your class.
average|n|sum of values divided by number of values|औसत|Find the average marks.
sum|n|the result of addition|योग|The sum of 4 and 5 is 9.
difference|n|the result of subtraction|अंतर|The difference of 9 and 4 is 5.
product|n|the result of multiplication|गुणनफल|The product of 3 and 4 is 12.
quotient|n|the result of division|भागफल|The quotient of 12 divided by 3 is 4.
divisor|n|the number by which we divide|भाजक|In 12 divided by 3, 3 is the divisor.
dividend|n|the number that is divided|भाज्य|In 12 divided by 3, 12 is the dividend.
remainder|n|the amount left after division|शेषफल|13 divided by 4 leaves remainder 1.
factor|n|a number that divides another exactly|गुणनखंड|2 is a factor of 10.
multiple|n|a number obtained by multiplying by an integer|गुणज|15 is a multiple of 5.
prime|adj|having only two factors, 1 and itself|अभाज्य|7 is a prime number.
composite|adj|having more than two factors|भाज्य|9 is a composite number.
rational|adj|expressible as p upon q where q is not zero|परिमेय|One-half is a rational number.
irrational|adj|not expressible as p upon q|अपरिमेय|Square root of 2 is irrational.
trigonometry|n|study of relations between sides and angles of triangles|त्रिकोणमिति|Trigonometry helps find height of a tower.|trig-uh-NOM-i-tree
sine|n|in a right triangle, opposite side upon hypotenuse|ज्या|Sine of 30 degrees is one-half.
cosine|n|in a right triangle, adjacent side upon hypotenuse|कोज्या|Cosine of 60 degrees is one-half.
height|n|the measurement from base to top|ऊँचाई|Find the height of the tower.
perimeter|n|the total length around a figure|परिमाप|Perimeter of a square is 4 into side.
area|n|the surface covered by a figure|क्षेत्रफल|Area of a triangle is half base into height.
capacity|n|the amount a container can hold|धारिता|Capacity of this bottle is 1 litre.
measurement|n|finding size, length or amount|मापन|Measurement needs a unit.
unit|n|a standard quantity used for measuring|मात्रक|Metre is a unit of length.
metre|n|the standard unit of length|मीटर|One metre equals 100 centimetres.
kilogram|n|the standard unit of mass|किलोग्राम|One kilogram equals 1000 grams.
litre|n|a unit for measuring liquids|लीटर|One litre equals 1000 millilitres.
democracy|n|government by representatives elected by the people|लोकतंत्र|In a democracy, citizens can vote.|di-MOK-ruh-see
constitution|n|the supreme written law of a country|संविधान|The Constitution of India came into force in 1950.|kon-sti-TYOO-shun
government|n|the group of people who rule a country or state|सरकार|The government runs schools and hospitals.|GUV-urn-munt
election|n|the process of choosing representatives by voting|चुनाव|Elections are held every five years.|i-LEK-shun
parliament|n|the law-making body of a country|संसद|Parliament makes laws for India.
president|n|the head of a republic or organisation|राष्ट्रपति|The President is the head of India.
minister|n|a member of the government in charge of a department|मंत्री|The Education Minister visited our school.
citizen|n|a legal member of a country|नागरिक|Every citizen has rights and duties.
rights|n|freedoms guaranteed to citizens|अधिकार|Right to education is a fundamental right.
duties|n|responsibilities of citizens|कर्तव्य|We must perform our duties honestly.
freedom|n|the power to act, speak or think without restriction|स्वतंत्रता|Freedom struggle gave us independence.
justice|n|fair treatment according to law|न्याय|Courts ensure justice for all.
equality|n|the state of being equal in rights and status|समानता|Equality before law is our right.
liberty|n|freedom from unfair control|स्वतंत्रता|Liberty is a value in our Constitution.
federalism|n|division of power between centre and states|संघवाद|Federalism allows states to make local laws.
republic|n|a country where the head is elected by people|गणतंत्र|India is a republic.
monarchy|n|rule by a king or queen|राजतंत्र|Monarchy was common in ancient times.
dictatorship|n|rule by one person with complete power|तानाशाही|Dictatorship denies people's freedom.
revolution|n|a great and sudden change in society or government|क्रांति|The French Revolution changed ideas of rights.
independence|n|freedom from rule of another country|स्वतंत्रता|India gained independence in 1947.
colonial|adj|related to rule by a foreign country|औपनिवेशिक|Colonial rule exploited India.
empire|n|a large group of countries ruled by one ruler|साम्राज्य|The Mughal empire was very large.
kingdom|n|a country ruled by a king or queen|राज्य|The kingdom was rich and powerful.
civilization|n|an advanced society with cities and culture|सभ्यता|Indus Valley civilization had planned cities.
ancient|adj|belonging to very old times|प्राचीन|Ancient people used stone tools.
medieval|adj|related to the middle ages|मध्यकालीन|Medieval forts still stand today.
modern|adj|related to present times|आधुनिक|Modern technology changes fast.
history|n|the study of past events|इतिहास|History teaches us about the past.
geography|n|the study of earth, places and environment|भूगोल|Geography explains maps and climate.
economy|n|the system of production, trade and money in a country|अर्थव्यवस्था|Agriculture supports our economy.
industry|n|making goods in factories|उद्योग|The textile industry employs many workers.
agriculture|n|growing crops and rearing animals|कृषि|Agriculture is the main occupation in villages.|AG-ri-kul-chur
monsoon|n|seasonal wind bringing heavy rain to South Asia|मानसून|The monsoon is important for farming.|mon-SOON
climate|n|the usual weather pattern of a place over many years|जलवायु|Rajasthan has a hot and dry climate.|KLY-mut
weather|n|day-to-day condition of atmosphere|मौसम|The weather is pleasant today.
season|n|one of the periods of the year with particular weather|ऋतु|Winter is a cold season.
rainfall|n|the amount of rain received|वर्षा|Rainfall is high in Kerala.
river|n|a large natural stream of water|नदी|The Ganga is a holy river.
mountain|n|a very high landform|पर्वत|The Himalayas are high mountains.
plateau|n|a flat-topped high land|पठार|The Deccan plateau is in south India.
plain|n|a large flat area of land|मैदान|The Ganga plain is fertile.
desert|n|a dry area with very little rainfall|मरुस्थल|Thar is a hot desert.
forest|n|a large area covered with trees|वन|Forests give us oxygen.
ocean|n|a very large sea|महासागर|The Pacific is the largest ocean.
continent|n|one of the large land masses of earth|महाद्वीप|Asia is the largest continent.
country|n|a nation with its own government|देश|India is our country.
state|n|a part of a country with its own government|राज्य|Uttar Pradesh is a state.
district|n|an administrative part of a state|जिला|Our district has many schools.
population|n|the number of people living in an area|जनसंख्या|Population of India is very large.
migration|n|movement of people from one place to another|प्रवास|Migration increases in cities.
urban|adj|related to towns and cities|शहरी|Urban areas have more facilities.
rural|adj|related to villages|ग्रामीण|Rural life is close to nature.
resource|n|something useful found in nature or society|संसाधन|Water is a precious resource.
mineral|n|a naturally occurring substance obtained from earth|खनिज|Iron ore is a mineral.
soil|n|the upper layer of earth where plants grow|मिट्टी|Black soil is good for cotton.
crop|n|plants grown for food or sale|फसल|Wheat is a rabi crop.
irrigation|n|supplying water to crops artificially|सिंचाई|Canals help in irrigation.
trade|n|buying and selling of goods|व्यापार|Trade connects countries.
bank|n|an institution that keeps money and gives loans|बैंक|We save money in a bank.
tax|n|money paid to government for public services|कर|Taxes build roads and schools.
income|n|money earned from work or business|आय|His income increased this year.
poverty|n|the state of being very poor|गरीबी|Education can remove poverty.
employment|n|work done for earning money|रोज़गार|Industries create employment.
development|n|growth and improvement|विकास|Development needs education and health.
transport|n|movement of people and goods|परिवहन|Buses are a means of transport.
railway|n|a system of trains and tracks|रेलवे|Indian railway is very large.
road|n|a path for vehicles to travel|सड़क|The road connects two villages.
port|n|a place where ships load and unload goods|बंदरगाह|Mumbai is a major port.
tourism|n|travelling for pleasure and visiting places|पर्यटन|Tourism creates jobs.
culture|n|customs, arts and way of life of a society|संस्कृति|India has a rich culture.
language|n|words used by people to communicate|भाषा|Hindi is a widely spoken language.
festival|n|a day of celebration|त्योहार|Diwali is a festival of lights.
tradition|n|a custom passed from generation to generation|परंपरा|We follow family traditions.
society|n|people living together in a community|समाज|Education improves society.
community|n|a group of people living in one area|समुदाय|Our community keeps the park clean.
family|n|parents and children living together|परिवार|My family has five members.
education|n|the process of learning and teaching|शिक्षा|Education is every child's right.
law|n|rules made by government for society|कानून|We must obey the law.
court|n|a place where legal cases are decided|न्यायालय|The court gave its decision.
police|n|people who maintain law and order|पुलिस|Police help keep us safe.
army|n|the military force of a country|सेना|The army protects our borders.
war|n|fighting between countries or groups|युद्ध|War causes great loss.
peace|n|a state without war or conflict|शांति|We all want peace.
treaty|n|a formal agreement between countries|संधि|Both countries signed a treaty.
boundary|n|a line marking the limit of an area|सीमा|The river forms the boundary.
map|n|a drawing of an area showing places|मानचित्र|Locate Delhi on the map.
globe|n|a spherical model of the earth|ग्लोब|The globe shows continents and oceans.
latitude|n|distance north or south of the equator|अक्षांश|Latitude affects climate.
longitude|n|distance east or west of prime meridian|देशांतर|Longitude helps find time.
equator|n|an imaginary line around the middle of earth|भूमध्य रेखा|Equator divides earth into two hemispheres.
hemisphere|n|half of the earth|गोलार्ध|India is in the northern hemisphere.
orbit|n|the path of a planet around the sun|कक्षा|Earth's orbit is elliptical.
planet|n|a large body moving around a star|ग्रह|Earth is our planet.
earth|n|the planet we live on|पृथ्वी|Earth is called the blue planet.
sun|n|the star at the centre of our solar system|सूर्य|The sun gives us light and heat.
moon|n|the natural satellite of earth|चंद्रमा|The moon shines at night.
star|n|a huge ball of hot gases giving light|तारा|Stars twinkle at night.
lunar|adj|related to the moon|चंद्र|Lunar eclipse occurs on full moon.
eclipse|n|blocking of light of sun or moon by another body|ग्रहण|Do not look directly at solar eclipse.
literature|n|written works like stories, poems and plays|साहित्य|English literature includes poems and prose.|LIT-ruh-chur
grammar|n|rules explaining how words are used in a language|व्याकरण|Good grammar makes answers clear.|GRAM-ur
synonym|n|a word with same or similar meaning|पर्यायवाची|Happy is a synonym of joyful.|SIN-uh-nim
antonym|n|a word with opposite meaning|विलोम शब्द|Hot is an antonym of cold.|AN-tuh-nim
metaphor|n|a figure of speech describing something as something else|रूपक|Calling time a thief is a metaphor.|MET-uh-for
simile|n|comparison using like or as|उपमा|As brave as a lion is a simile.
poem|n|a piece of writing in verse|कविता|We learnt a poem by heart.
poetry|n|poems in general|काव्य|Poetry expresses feelings.
poet|n|a person who writes poems|कवि|The poet described nature beautifully.
novel|n|a long story in book form|उपन्यास|She is reading a novel.
drama|n|a play performed on stage|नाटक|Our class performed a drama.
character|n|a person in a story or play|पात्र|The main character is very kind.
author|n|a person who writes a book|लेखक|Who is the author of this story?
chapter|n|a main division of a book|अध्याय|Read chapter three today.
paragraph|n|a group of sentences on one idea|अनुच्छेद|Write a paragraph on your school.
sentence|n|a group of words making complete sense|वाक्य|Begin a sentence with a capital letter.
word|n|a unit of language with meaning|शब्द|Learn five new words daily.
alphabet|n|the set of letters of a language|वर्णमाला|English alphabet has 26 letters.
vowel|n|a, e, i, o, u sounds or letters|स्वर|A is a vowel.
consonant|n|a letter that is not a vowel|व्यंजन|B is a consonant.
noun|n|a word naming a person, place or thing|संज्ञा|Delhi is a proper noun.
verb|n|a word showing action or state|क्रिया|Run is a verb.
adjective|n|a word describing a noun|विशेषण|Beautiful is an adjective.
adverb|n|a word describing a verb, adjective or adverb|क्रिया विशेषण|Quickly is an adverb.
pronoun|n|a word used instead of a noun|सर्वनाम|He is a pronoun.
preposition|n|a word showing relation, like in, on, at|पूर्वसर्ग|On is a preposition.
conjunction|n|a word joining words or sentences|संयोजक|And is a conjunction.
tense|n|the form of verb showing time of action|काल|Past tense shows completed action.
predicate|n|the part of sentence telling about subject|विधेय|In the sentence, predicate tells the action.
active|adj|in grammar, subject does the action|कर्तृवाच्य|Active voice is direct and clear.
passive|adj|in grammar, subject receives the action|कर्मवाच्य|Passive voice focuses on the object.
narration|n|reporting what someone said|कथन|Direct narration uses quotation marks.
punctuation|n|marks like full stop and comma in writing|विराम चिह्न|Use punctuation correctly.
comma|n|a punctuation mark showing a short pause|अल्पविराम|Put a comma after the first item.
question|n|a sentence asking for information|प्रश्न|Answer every question.
answer|n|a reply to a question|उत्तर|Write the answer in points.
meaning|n|what a word or sentence expresses|अर्थ|Find the meaning of this word.
vocabulary|n|all the words a person knows|शब्दावली|Reading improves vocabulary.|vuh-KAB-yuh-ler-ee
dictionary|n|a book or tool giving meanings of words|शब्दकोश|Use the dictionary for new words.
prose|n|ordinary written language, not poetry|गद्य|This lesson is in prose.
verse|n|a line or stanza of a poem|पद्य / छंद|Read the first verse aloud.
rhyme|n|similar sounds at ends of lines|तुक|Cat and hat rhyme.
rhythm|n|a regular pattern of sounds or beats|लय|The poem has a nice rhythm.
theme|n|the main idea of a story or poem|विषय|The theme is kindness.
moral|n|the lesson taught by a story|नैतिक शिक्षा|The moral is honesty is best.
summary|n|a short form giving main points|सारांश|Write a summary of the lesson.
comprehension|n|understanding of a passage|बोध|Comprehension questions test understanding.
essay|n|a short piece of writing on a topic|निबंध|Write an essay on pollution.
notice|n|a short written announcement|सूचना|Read the school notice.
report|n|an account of an event|प्रतिवेदन|Write a report on the function.
dialogue|n|conversation between people|संवाद|Write a dialogue between two friends.
speech|n|a talk given to an audience|भाषण|She gave a speech on environment.
debate|n|a formal discussion with opposing views|वाद-विवाद|Our team won the debate.
reading|n|looking at and understanding written words|पठन|Reading daily improves English.
writing|n|forming words and sentences on paper|लेखन|Writing practice improves marks.
listening|n|paying attention to what is heard|श्रवण|Listening is an important skill.
speaking|n|expressing thoughts in words|बोलना|Speaking practice builds confidence.
spelling|n|the correct order of letters in a word|वर्तनी|Check the spelling carefully.
pronunciation|n|the way a word is spoken|उच्चारण|Correct pronunciation helps speaking.
translation|n|changing words from one language to another|अनुवाद|Translation needs meaning, not just words.
curious|adj|eager to know or learn|जिज्ञासु|Curious students ask good questions.|KYOO-ree-us
`;

const POS: Record<string, string> = {
  n: "noun", v: "verb", adj: "adjective", adv: "adverb",
  prep: "preposition", pron: "pronoun", conj: "conjunction",
};

function parse(raw: string): OfflineEntry[] {
  return raw.split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
    const [word, pos, meaning, hindi, example, pron] = line.split("|").map((s) => (s ?? "").trim());
    return { word, pos: POS[pos] ?? pos, meaning, hindi, example, pron: pron ?? "" };
  }).filter((e) => e.word && e.meaning && e.hindi && e.example);
}

const seen = new Set<string>();
export const OFFLINE_DICTIONARY: OfflineEntry[] = [...parse(RAW_SUBJECTS), ...parse(RAW_EVERYDAY), ...parse(RAW_MORE)]
  .filter((e) => (seen.has(e.word) ? false : (seen.add(e.word), true)));

export const OFFLINE_COUNT = OFFLINE_DICTIONARY.length;
