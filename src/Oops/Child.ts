

class student{

name:string=""
rollid:number=0
age:number=0
isactive:boolean=false
topic:string=""

constructor(name:string, rollid:number, age:number, isactive:boolean, topic:string){
this.name = name;
this.rollid = rollid;
this.age = age;
this.isactive = isactive;
this.topic = topic;
}

displaystudentdetails(){
console.log("Student name:", this.name)
console.log("Student roll id:", this.rollid)
console.log("Student age:", this.age)
console.log("Student is active:", this.isactive)
console.log("Student topic:", this.topic)

}
activestatus(){
if(this.isactive){
console.log("Student is active")
}
else{
console.log("Student is not active")

}

}

}
console.log("Student details are as follows:")
console.log("=====================================")
let student1=new student("yamini", 101, 20, true, "typescript");
student1.displaystudentdetails();
student1.activestatus();
console.log("=====================================")

let student2=new student("sai", 102, 21, true, "javascript");
student2.displaystudentdetails();
