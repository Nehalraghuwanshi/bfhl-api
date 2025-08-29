const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Your info
const FULL_NAME = "Nehal Raghuwanshi"; // lowercase
const DOB = "03/07/2004";       // ddmmyyyy
const EMAIL = "nehalraghuwanshi2004@gmail.com";
const ROLL_NUMBER = "22BCE3307";

// Helpers
const isNumber = (str) => /^\d+$/.test(str);
const isAlphabet = (str) => /^[a-zA-Z]+$/.test(str);
const makeAltCapsReverse = (alphabets) => {
  const str = alphabets.join("");
  let reversed = str.split("").reverse().join("");
  return reversed
    .split("")
    .map((ch, idx) => (idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");
};

// Route
app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data || [];
    let odd_numbers = [], even_numbers = [], alphabets = [], special_characters = [];
    let sum = 0;

    for (let item of data) {
      if (isNumber(item)) {
        let num = parseInt(item);
        if (num % 2 === 0) even_numbers.push(item);
        else odd_numbers.push(item);
        sum += num;
      } else if (isAlphabet(item)) {
        alphabets.push(item.toUpperCase());
      } else {
        special_characters.push(item);
      }
    }

    res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string: makeAltCapsReverse(alphabets),
    });
  } catch (err) {
    res.status(500).json({ is_success: false, error: err.message });
  }
});

// Local server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
