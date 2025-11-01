import React, { useEffect } from 'react'
import { Row,Col } from 'react-bootstrap'
import RestCard from '../components/RestCard'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRestaurent } from '../redux/restaurentSlice'
// import {restaurentSlice} from "../redux/restaurentSlice"

 
function Home() {

  const allRestaurent = useSelector((state) => state.restaurent.allRestaurent)
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(fetchRestaurent())
  },[])
  return (
    <>
      <Row className='mt-5'>
        {
          allRestaurent.length?allRestaurent.map(restaurent=>(
        
        <Col className='px-5 py-3' sm={12} md={6} lg={4} xl={3}>
        <RestCard  restaurent={restaurent} key={restaurent.id}  />
        </Col>
        ))
        :null


        }
         
      </Row>
    
    </>
  )
}

export default Home