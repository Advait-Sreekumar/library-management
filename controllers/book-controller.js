const {BookModel, UserModel} = require("../models")
const IssuedBook = require("../dto/book-dto");

// const getAllBooks = ()=>{

// }

// const getSingleBookById = ()=>{
    
// }




// module.exports= {
//     getAllBooks,
//     getSingleBookById
// }



exports.getAllBooks = async(req,res)=>{
    const books= await BookModel.find()

    if(books.length===0){
        return res.status.json({
            success:false,
            message: "No books in the system"
        })
    }
    res.status(200).json({
        success:true,
        data:books
    })
}

exports.getSingleBookById = async(req,res)=>{
    const {id} =req.params;
    const book = await BookModel.findById(id);

    if(!book){
        return res.status(404).json({
            success:false,
            message:"Book not found"
        })
    }

    res.status(200).json({
        success:true,
        data:book
    })
}


exports.getAllIssuedBooks = async(req,res)=>{
    const users = await BookModel.find({
        issuedBook:{$exists:true}
    }).populate("issuedBook")
    
    const issuedBook= users.map((each)=>{
        return new issuedBook(each);
    });

    if(issuedBook.length===0){
        return res.status(404).json({
            success:false,
            message:"No issued books found"
        })
    }
    res.status(200).json({
        success:true,
        data:issuedBook
    })
}

exports.addNewBook = async(req,res)=>{
    const {data}= req.body;
    
    if(!data || Object.keys(data).length===0){
        return res.status(404).json({
            success:false,
            message:"Data not recieved"
        })
    }

    await BookModel.create(data);

    const allBooks= await BookModel.find();
    res.status(201).json({
        success:true,
        message:"Book added",
        data:allBooks
    })   
}

exports.updateOneBook= async(req,res)=>{
    const {id}= req.params;
    const {data}= req.body;

    if(!data || Object.keys(data).length===0){
        return res.status(404).json({
            success:false,
            message:"Data not recieved"
        })
    }

    const updatedBook = await BookModel.findOneAndUpdate(
        {_id:id},
        data,
        {new:true}
    );

    if(!updatedBook){
        return res.status(404).json({
            success:false,
            message: `Book not found for id: ${id}`
        })
    }

    res.status(200).json({
        success: true,
        message : "Book updated successfully",
        data: updatedBook
    })
}


exports.deleteBookById = async(req,res)=>{
    const {id}= req.params;

    const book= await BookModel.findById(id);
    if(!book){
        return res.status(404).json({
            success: false,
            message: " Book not found at id"
        })
    }

    await BookModel.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message : "Book deleted successfully"
    })
}