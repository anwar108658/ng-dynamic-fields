export interface fields{
    name:string,
    type:string,
    label:string,
    required:boolean,
}

export let stdFields:fields[] = [
    {name:"studentName",type:"text",label:"Student",required:true},
    {name:"age",type:"number",label:"Age",required:true},
    {name:"class",type:"text",label:"Class",required:true},
    {name:"phone",type:"number",label:"Phone#",required:true},
]