const bookModel = require("../models/bookModel");
const stripe = require('stripe')(process.env.stripeSecret)
exports.addBook = async (req, res) => {
    try {
        let { title, author, noPages, imgUrl, price, discountPrice, abstract, publisher, language, isbn, category } = req.body;
        // from jwt middleware
        let sellerMail = req.userMail;
        // if single image then file , for multi image use files
        let uploadedImages = req.files.map((eachImg) => eachImg.filename);

        let existingBook = await bookModel.findOne({ title });
        if (existingBook) {
            res.status(409).json({ message: "Book with this title already exists" });
        } else {
            let newBook = new bookModel({ title, author, noPages, imgUrl, price, discountPrice, abstract, publisher, language, isbn, category, sellerMail, uploadedImages });
            await newBook.save();
            res.status(201).json({ message: "Book added successfully", newBook });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in the server" })
    }
}

exports.getAllBooks = async (req, res) => {
    try {
        let { search } = req.query;
        mail = req.userMail
        let pattern = {
            title: {
                $regex: search,
                $options: 'i'
            },
            sellerMail: {
                $ne: mail
            }
        }
        let allBooks = await bookModel.find(pattern);
        res.status(200).json({ message: "Successfully fetched books data", allBooks })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in server" })
    }
}

exports.getLimitedBooks = async (req, res) => {
    try {
        let limitedBooks = await bookModel.find().limit(6);
        res.status(200).json({ message: "Successfully fetched books data", limitedBooks })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in server" })
    }
}

exports.getSingleBook = async (req, res) => {
    try {
        let { id } = req.params;
        let bookData = await bookModel.findById(id);
        res.status(200).json(bookData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in server when fetching single book" })
    }
}

exports.buyBook = async (req, res) => {
    try {
        let buyerMail = req.userMail
        let { id } = req.params
        // let bookDetails = bookModel.findById(id)
        // update data and add buyer mail to the book details
        let updatedData = await bookModel.findByIdAndUpdate({ _id: id }, { buyerMail }, { new: true })
        let actualPrice = updatedData.price - updatedData.discountPrice
        let line_items = [
            {
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: updatedData.title,
                        description: updatedData.abstract,
                        images: [updatedData.imgUrl],
                        metadata: {
                            author: updatedData.author,
                            category: updatedData.category,
                            price: updatedData.price,
                            buyerMail,
                            sellerMail: updatedData.sellerMail
                        }
                    },
                    unit_amount: Math.round(actualPrice * 100)
                },
                quantity: 1
            }
        ]
        let session = await stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types: ['card', 'upi'],
            line_items,
            success_url: 'https://bookstore-fe-beige.vercel.app/paymentSuccess',
            cancel_url: 'http://localhost:5173/paymentFailure',
        })

        res.status(200).json(session)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in server when fetching single book" })
    }
}

exports.getBoughtBooks = async (req, res) => {
    try {
        let buyerMail = req.userMail
        let boughtBooks = await bookModel.find({ buyerMail })
        res.status(200).json(boughtBooks)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong in server " })
    }
}

exports.getSoldBooks = async (req, res) => {
    try {
        let sellerMail = req.userMail
        let soldBooks = await bookModel.find({ sellerMail })
        console.log(sellerMail)
        res.status(200).json(soldBooks)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "something went wrong with the server" })
    }
}