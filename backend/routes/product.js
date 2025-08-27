import express from 'express'
import multer from 'multer'
import { isAuthenticatedUser, authorizeRoles } from '../middlewares/auth.js'
import { addProduct, getProducts, getProductDetails, updateProduct, deleteProduct } from '../controllers/productController.js'

const upload = multer({ dest: 'uploads/' })
const router = express.Router()

//GET isteyinin marsurutunu qurdum
router.get("/mehsullar", getProducts)
router.get("/mehsullar/:id", getProductDetails)

router.post('/admin/product', isAuthenticatedUser, authorizeRoles('admin'), upload.single('image'), addProduct)
router.put('/admin/product/:id', isAuthenticatedUser, authorizeRoles('admin'), upload.single('image'), updateProduct)
router.delete('/admin/product/:id', isAuthenticatedUser, authorizeRoles('admin'), deleteProduct)

export default router




