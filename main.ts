import { add } from "./functions/add.js";
import { deleteId } from "./functions/delete.js";
import { complete } from "./functions/complete.js";
import { customList } from "./functions/listFilter.js";
import { listAll } from "./functions/list.js";
import { dataArray } from "./db.js";

const input = process.argv.slice(2);//Getting input from terminal and slicing node.js and appname.js
const action = input[0]; //first argument
const payload = input[1]; //second argument 
if (!action) { //check for correct input
  console.log("please provide input");
  process.exit(1);
}
//dataArray;
main(action, payload); //calling main function
function main(data: string, payload: string | undefined) {
  switch (data) {
    case "add":
      if (!payload) {
        console.log("please enter task name");
        break;
      }
      console.log(add(payload));
      break;
    case "complete":
      if (!payload) {
        console.log("please enter task id number");
        break;
      }
      const taskNum = Number(payload);//converting to number
      if (isNaN(taskNum)) { //checking if input is not a number
        console.log("please enter task id as number not string");
        break;
      }
      console.log(complete(taskNum));
      break;
    case "list":
      if (!payload) {
        listAll();
        break;
      }
      if (payload?.substring(0, 8) === "--status=") {
        console.log("enter correct format");
        break;
      }
      const getStatus = payload?.substring(9);
      if (!getStatus) {
        console.log("enter correct status name");
        break;
      }
      console.log(customList(getStatus));
      break;
    case "delete":
      if (!payload) {
        console.log("please enter task id number");
        break;
      }
      const taskNum2 = Number(payload);
      if (isNaN(taskNum2)) {
        console.log("please enter task id number not string");
        break;
      }
      console.log(deleteId(taskNum2));
      break;
    default:
      console.log("please enter valid input");
      break;
  }
}
