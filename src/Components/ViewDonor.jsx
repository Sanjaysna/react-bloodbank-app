import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from './Navbar'

const ViewDonor = () => {

    const [data, changeData] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchData = () => {

        axios.get("https://host-demo-app.onrender.com/api/donors")
            .then((response) => {
                changeData(response.data)
                setLoading(false)
            })
            .catch((error) => {
                console.log(error)
                setLoading(false)
            })

    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div>

            <Navbar />

            <div className="container mt-4">

                <h2 className="text-center mb-4">
                    View All Donors
                </h2>

                {
                    loading ?

                        <h3 className="text-center">
                            Loading...
                        </h3>

                        :

                        <table className="table table-bordered table-striped">

                            <thead className="table-dark">

                                <tr>
                                    <th>Name</th>
                                    <th>Age</th>
                                    <th>Gender</th>
                                    <th>Blood Group</th>
                                    <th>Phone</th>
                                    <th>City</th>
                                    <th>Weight (kg)</th>
                                </tr>

                            </thead>

                            <tbody>

                                {
                                    data.map((value, index) => {

                                        return (

                                            <tr key={index}>

                                                <td>{value.donor_name}</td>
                                                <td>{value.age}</td>
                                                <td>{value.gender}</td>
                                                <td>{value.blood_group}</td>
                                                <td>{value.phone}</td>
                                                <td>{value.city}</td>
                                                <td>{value.weight_kg}</td>

                                            </tr>

                                        )

                                    })
                                }

                            </tbody>

                        </table>

                }

            </div>

        </div>
    )
}

export default ViewDonor