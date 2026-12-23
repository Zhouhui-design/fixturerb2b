import { Navigate } from 'react-router-dom'

// The previous enhanced demo contained an obsolete, unrelated product range.
// Keep this module as a safe redirect for any old import or internal link.
const ProductsPageEnhanced = () => <Navigate to="/products" replace />

export default ProductsPageEnhanced
