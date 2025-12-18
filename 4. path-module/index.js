const path =require("path");

console.log("Directory name:",path.dirname(__filename));

console.log("File name:",path.basename(__filename));

console.log("File extension:",path.extname(__filename));


const joinpath=path.join("/user","documents", "node","projects");

console.log("joined path",joinpath);


const resolvePath= path.resolve('user','documents','node','projects');
console.log('Resolve path:',resolvePath);


const normalizePath= path.normalize('/user/.document/..node/project');
console.log('normalize path:',normalizePath);

