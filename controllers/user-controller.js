const {BookModel, UserModel} = require("../models")
const { find } = require("../models/user-model")


exports.getAllUsers = async(req,res)=>{
    const books = await UserModel.find();

    if(books.length===0){
        res.status(400).json({
            success: true,
            message:"No users in the database"
        })
    }
}

exports.getUserById = async(req,res)=>{
    const {id}= req.params;

    const user = await UserModel.findById(id);
    if(user.length===0){
        return res.status(400).json({
            success: false,
            message:"No such user"
        })
    }

    res.status(200).json({
        success: true,
        message:" User added succesfully"
    })
}

exports.addNewUser = async(req,res)=>{
    const {data} = req.body;

    if(!data || Object.keys(data).length===0){
        res.status(404).json({
            success:true,
            message:"Please give all the required data"
        })
    }

    await UserModel.create(data);
    res.status(200).json({
        success: true,
        message: " User added successfully",
        data:data
    })
}

exports.updateUserById= async(req,res)=>{
    const {id}= req.params;
    const {data}= req.body;

    if(!data || Object.keys(data).length===0){
        res.status(404).json({
            success:true,
            message:"Please give all the required data for updating"
        })
    }

    const updatedUser= await UserModel.findByIdAndUpdate(id,data,{new:true})

    if(!updatedUser){
        return res.status(400).json({
            success:false,
            message:"Please provide details"
        })
    }

    res.status(200).json({
        success:true,
        message:"User updated",
        data: updatedUser
    })
}

exports.deleteUserById = async(req,res)=>{
    const {id}= req.params;

    const user= UserModel.findById(id);

    if(!user){
        return res.status(404).json({
            success:false,
            message:"No such user"
        })
    }
    res.status(200).json({
        success: true,
        message:"User deleted"
    })
}

exports.subscriptionDetailsById = async(req,res)=>{
    const {id}= req.params;

    const user= UserModel.findById(id);

    if(!user){
        return res.status(404).json({
            success:false,
            message:"No such user"
        })
    }
    const getDateInDays=(data= '')=>{
        let date;
        if(data){
            date = new Date(data);
        }else{
            date= new Date();
        } 
        let days= Math.floor(date/(1000*60*60*24));
        return days;
    }

    const subscriptionType= (date)=>{
        if(user.subscriptionType==="Basic"){
            date= date+90;
        }else if(user.subscriptionType==="Standard"){
            date=date+180
        }else if(user.subscriptionType==="Premium"){
            date+=365
        }
        return date;
    }

    let returnDate= getDateInDays(user.returnDate);
    let currentDate= getDateInDays();
    let subscriptionDate= getDateInDays(user.subscriptionDate);
    let subscriptionExpiration= subscriptionType(subscriptionDate)

    const data={
        ...user,
        subscriptionExpired: subscriptionExpiration < currentDate,
        subscriptionDaysLeft: subscriptionExpiration-currentDate,
        daysLeftForExpiration: returnDate - currentDate ? "Book is overdue" : returnDate,
        fine: returnDate< currentDate ? subscriptionExpiration <= currentDate ?200 :100: 0
    }

    res.status(200).json({
        success:true,
        data:data
    });
    
}