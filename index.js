const fs = require('fs')

const data = fs.readFileSync('./fictional_characters_db_v2.csv', 'utf8')

const arrayData = data.split('\r\n');
// console.log (arrayData)



const properties = arrayData[0].split(';');

const resultArray = []

for (let i = 1; i < arrayData.length; i++) {
    const element = arrayData[i];
    const values = element.split(';')
    
    const obj = {}

    properties.forEach((prop , i) => {
        obj[prop] = values[i]
    }
    )
    
    resultArray.push(obj)
}

// console.log(resultArray)

fs.writeFileSync('fictional_characters_db_v2.json', JSON.stringify(resultArray, null, 2),'utf8')
