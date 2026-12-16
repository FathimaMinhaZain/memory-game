const API_URL = 'https://dog.ceo/api/breeds/image/random/'

function getBreedName(url) {
  // first split
  // 'https://images.dog.ceo/breeds/hound-afghan/x.jpg'
  // [0] - https://images.dog.ceo
  // [1] - hound-afghan/x.jpg   === breedName
  const breedName = url.split('/breeds/')[1]?.split('/')[0] ?? dog
  // second split
  // 'hound-afghan/x.jpg'
  // [0] - hound-afghan === breedName
  // [1] - x.jpg   
  return breedName.split('-').reverse().join(' ')
  // remove hyphen and reverse the order of the words, => afghan hound
}

export async function fetchCards(count, signal) {

  // for count = 6, the URL ends in /random/6 to get 6 dog pics
  const response = await fetch(API_URL + count, { signal })

  if (!response.ok) throw new Error(`Request failed: ${response.status}`)

  const data = await response.json()

  // deletes duplicates and sets the url as id for each img 
  return [...new Set(data.message)].map((url) => ({
    id:url,
    image:url,
    name : getBreedName(url)
  }))

}