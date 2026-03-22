const mammoth = require("mammoth");
const fs = require("fs");

mammoth.extractRawText({path: "C:\\Users\\Shankar S\\Desktop\\RESUME\\Common - AI\\RESUME_SHANKAR.docx"})
    .then(function(result){
        var text = result.value; 
        fs.writeFileSync("src/data/dataset.txt", text, "utf-8");
        console.log("Dataset created successfully.");
    })
    .catch(console.error);
