import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

import TableHOC from './../components/admin/TableHOC'


const columns = [
    {
        Header: 'ID',
        accessor: '_id',
    },
    {
        Header: 'Quantity',
        accessor: 'quantity',
    },
    {
        Header: 'Discount',
        accessor: 'discount',
    },
    {
        Header: 'Amount',
        accessor: 'amount',
    },
    {
        Header: 'Statue',
        accessor: 'status',
    },
    {
        Header: 'Action',
        accessor: 'action',
    },
]
const Orders = () => {
    const [row, setRow] = useState([
        {
            _id: "adsdsa",
            amount: 4000,
            quantity: 5,
            discount: 10,
            status: <span className='red'>Processing</span>,
            action: <Link to={`/order/ajdks`}>View</Link>

        },
    ]);
    const Table = TableHOC(columns, row, "dashboard-product-box", "Orders", row.length > 6)();
    return (
        <div className='container'>
            <h1>MY ORDERS</h1>
            {Table}
        </div>
    )
}

export default Orders
