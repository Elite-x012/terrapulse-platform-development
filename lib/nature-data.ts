export type NatureSite = {
  id: string
  name: string
  district: string
  habitat: string
  coordinates: [number, number]
  index: number
  recordings: number
  species: string[]
  note: string
}

export const natureSites: NatureSite[] = [
  { id: 'volcanoes', name: 'Volcanoes foothill corridor', district: 'Musanze', habitat: 'Montane forest edge', coordinates: [-1.47, 29.55], index: 82, recordings: 18, species: ['Ruwenzori turaco', 'Rwenzori nightjar', 'Crowned crane'], note: 'A high-elevation forest edge where forest and smallholder farms meet.' },
  { id: 'musanze-coffee', name: 'Musanze shade coffee', district: 'Musanze', habitat: 'Agroforestry farm', coordinates: [-1.51, 29.63], index: 67, recordings: 9, species: ['Variable sunbird', 'African paradise flycatcher', 'Tree frog'], note: 'Sample farm observations near the Volcanoes landscape; not a verified farm survey.' },
  { id: 'gishwati', name: 'Gishwati forest reserve', district: 'Rutsiro', habitat: 'Montane rainforest', coordinates: [-1.82, 29.38], index: 88, recordings: 14, species: ['Ruwenzori turaco', 'Mountain buzzard', 'Forest tree frog'], note: 'A restored forest landscape in Rwanda’s western highlands.' },
  { id: 'kigali-wetland', name: 'Nyandungu urban wetland', district: 'Kigali', habitat: 'Restored wetland', coordinates: [-1.93, 30.12], index: 54, recordings: 7, species: ['Grey-crowned crane', 'Reed frog', 'African reed warbler'], note: 'Wetland and grassland habitat within the Kigali area.' },
  { id: 'nyungwe', name: 'Nyungwe forest edge', district: 'Nyamasheke', habitat: 'Rainforest edge', coordinates: [-2.48, 29.20], index: 91, recordings: 3, species: ['Great blue turaco', 'Red-collared mountain babbler', 'Forest robin'], note: 'Illustrative forest-edge point near Nyungwe; coordinates are intentionally approximate.' },
  { id: 'akagera', name: 'Akagera wetland fringe', district: 'Kayonza', habitat: 'Savanna wetland', coordinates: [-1.85, 30.73], index: 74, recordings: 2, species: ['African fish eagle', 'Papyrus gonolek', 'Frog calls'], note: 'A sample listening area near the park landscape, not inside a surveyed protected site.' },
  { id: 'huye-school', name: 'Huye community learning garden', district: 'Huye', habitat: 'School garden', coordinates: [-2.60, 29.74], index: 42, recordings: 1, species: ['Variable sunbird', 'Village weaver', 'Insects'], note: 'A school-garden example; low sample count means patterns are preliminary.' },
  { id: 'lake-kivu', name: 'Lake Kivu hillside farms', district: 'Rubavu', habitat: 'Coffee agroforestry', coordinates: [-1.68, 29.26], index: 61, recordings: 5, species: ['Red-chested cuckoo', 'Olive sunbird', 'Insects'], note: 'An illustrative hillside farm landscape above Lake Kivu.' },
]

export const conservationLessons = [
  { title: 'A forest is a living network', topic: 'Ecosystems', text: 'Trees, fungi, insects, birds, water and people interact. Protecting habitat and connections between habitats can matter as much as protecting a single species.', action: 'Look for one way a nearby green space connects to another.' },
  { title: 'Why shade matters', topic: 'Agroforestry', text: 'Trees within farms can offer shade, soil cover and habitat. Outcomes depend on local species, farm practices and landscape context; tree cover alone does not prove a farm is wildlife-friendly.', action: 'Ask a grower which native trees they keep and why.' },
  { title: 'Listen carefully, interpret gently', topic: 'Field methods', text: 'Sound recordings capture only a moment. Rain, wind, traffic, season, device placement and overlapping calls affect what a classifier might detect.', action: 'Note the time, weather and sound conditions alongside an observation.' },
  { title: 'Wetlands work quietly', topic: 'Water & wetlands', text: 'Wetlands can slow runoff, hold water and provide habitat. Draining or filling them may affect downstream communities, so local planning and permits should be checked before projects begin.', action: 'Find out who manages a nearby wetland and how community members can participate.' },
  { title: 'Restoration starts with people', topic: 'Community action', text: 'Long-lasting conservation is shaped with local residents, landholders and Indigenous and community knowledge holders. Participation, consent and fair benefit-sharing are essential.', action: 'Invite local knowledge holders to help define a conservation goal.' },
]
