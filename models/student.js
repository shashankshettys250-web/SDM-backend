//import
//schema creation
//export

import mongoose  from "mongoose";

const studentSchema = new mongoose.Schema({
    sname :{ Type:String   },
    sphone:{Type:Number },
    semail:{Type:String},
    spassward:{Type:String}
})
export default mongoose.model("student",studentSchema)

