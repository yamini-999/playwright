
let str: string="Hello mom and dad need to attend madam invitation"
let ch:string="madam"

for(let i=0;i<str.length;i++){
    let ch: string=str.charAt(i)
    let findIndex:number=str.indexOf(ch)
    let lastIndex:number=str.lastIndexOf(ch)
    if(findIndex!==lastIndex){
        console.log("The character "+ch+" is repeated in the string")
    }
    else{
        console.log("The character "+ch+" is not repeated in the string")
    }

}

