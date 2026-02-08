class issuedBook{
    _id;
    name;
    price;
    author;

    constructor(user){
        this._id = user.issuedBook._id;
        this.name = user.issuedBook.name;
        this.price = user.issuedBook.price;
        this.author = user.issuedBook.author;
        this.issuedBy = user.name;
        this.issuedDate = user.issuedDate;
        this.returnDate = user.returnDate;
        
    }
}