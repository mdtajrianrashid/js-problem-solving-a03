// Problem 04 - Delete / Store

var fileName= "pdfData.jpg";

if(fileName[0] === '#'){
    console.log('Store');
}
else if(fileName.endsWith('.pdf')){
    console.log('Store');
}
else if(fileName.endsWith('.docx')){
    console.log('Store');
}
else{console.log('Delete')}