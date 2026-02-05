const fs = require('fs');
const path = require("path")

function readDirectorySync(dir) {
    let results = [];

    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            results = results.concat(readDirectorySync(filePath));
        } else {
            results.push(filePath);
        }
    });

    return results;
}
// 在 dir 中查找到 desName 文件
function getDesFile(dir, desName){
    let retCt = readDirectorySync(dir)
    let retFl =  ""
    for (var i = 0; i < retCt.length; i++) {
        let retStr = retCt[i];
        let retMatch = retStr.match(new RegExp(desName))
        if(retMatch && retMatch.length > 0){
            retFl = retStr
            break
        }
    }
    // console.log(retCt)
    // console.log(retFl)
    return retFl;
}

var delFile = function (fullPath) {
    // if (!fs.existsSync(dir))
    //     return;
    // var readDir = fs.readdirSync(dir);
    // for (var i in readDir) {
    //     var fullPath = path.join(dir, readDir[i]);
    //     fs.statSync(fullPath).isDirectory() ? delFile(fullPath) : fs.unlinkSync(fullPath);
    // }
    if(!fs.statSync(fullPath).isDirectory()){
        console.log("[fullPath]",fullPath)
        fs.unlinkSync(fullPath)
    }
};

// .meta
// getDesFile("E:\\myProject\\creatorUp\\creator382Brazil\\build\\web-mobile", /[\s\S]{1,30}50d94520-f398-4b46-b1b3-81e6fc935615[\s\S]{1,30}/);

// const filePath = String.raw`E:\z_testDir\images`
// let gInfo = readDirectorySync(filePath)
// // // console.log(gInfo)
// for (var i = 0; i < gInfo.length; i++) {
//     let g1 = gInfo[i]
//     if(fs.existsSync(g1) && g1.slice(-5) == ".meta"){
//         delFile(g1)
//     }
// }


module.exports = {
    readDirectorySync,
    getDesFile,
}