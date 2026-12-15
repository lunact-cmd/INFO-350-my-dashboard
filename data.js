// array of objects for the API (made up users and posts)
// type is "users" or "posts" so the server knows which ones to send
module.exports = [
  {
    id: 1, type: "users", name: "Maya Rivers", username: "mayar", email: "maya@example.com",
    phone: "555-0101", company: { name: "Fern & Field" }, address: { city: "Portland" }
  },
  {
    id: 2, type: "users", name: "Theo Park", username: "theop", email: "theo@example.com",
    phone: "555-0102", company: { name: "Bright Lantern Books" }, address: { city: "Chicago" }
  },
  {
    id: 3, type: "users", name: "Amara Cole", username: "amarac", email: "amara@example.com",
    phone: "555-0103", company: { name: "Willow Studio" }, address: { city: "Atlanta" }
  },
  {
    id: 4, type: "users", name: "Leo Santos", username: "leos", email: "leo@example.com",
    phone: "555-0104", company: { name: "Harbor Coffee" }, address: { city: "Boston" }
  },
  {
    id: 5, type: "users", name: "Nina Patel", username: "ninap", email: "nina@example.com",
    phone: "555-0105", company: { name: "Cloudberry Labs" }, address: { city: "Austin" }
  },
  {
    id: 6, type: "users", name: "Owen Brooks", username: "owenb", email: "owen@example.com",
    phone: "555-0106", company: { name: "Mosswood Design" }, address: { city: "Denver" }
  },
  {
    id: 7, type: "posts", userId: 1, title: "Plan tomorrow tonight",
    body: "Writing down three tasks before bed makes the morning much calmer."
  },
  {
    id: 8, type: "posts", userId: 2, title: "A small reading goal",
    body: "Ten pages a day adds up to more than a dozen books in a year."
  },
  {
    id: 9, type: "posts", userId: 3, title: "Pick a color palette first",
    body: "Choosing a few colors before writing any CSS keeps the whole page consistent."
  },
  {
    id: 10, type: "posts", userId: 5, title: "Read the error message",
    body: "The line number and the first sentence usually point right at the problem."
  }
];
