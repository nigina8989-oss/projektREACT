import React from 'react'
import instance from '../utils/axios'
import { useQuery } from '@tanstack/react-query'
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";

const Cars = () => {
   
     async function handleGetCars(){
      let res = await  instance.get('/cars')
      return res.data
    }

    const {isLoading, error, data} = useQuery({
      queryKey: ['getCars'],
      queryFn: handleGetCars
    })

    if(isLoading) return <h1>Loading...</h1>
    if(error) return <h1>Error: {error.message}</h1>

  return (
    <div className='mt-8 grid grid-cols-3 gap-6'>
     {data.map((car) =>(
        <Card className="w-96">
      <CardHeader shadow={false} floated={false} className="h-96">
        <img
          src={car.img}
          alt="card-image"
          className="h-full w-full object-cover"
        />
      </CardHeader>
      <CardBody>
        <div className="mb-2 flex items-center justify-between">
          <Typography color="blue-gray" className="font-medium">
            {car.model}
          </Typography>
          <Typography color="blue-gray" className="font-medium">
            ${car.price}
          </Typography>
        </div>
        <Typography
          variant="small"
          color="gray"
          className="font-normal opacity-75"
        >
          car year: {car.year}
        </Typography>
         <Typography
          variant="small"
          color="gray"
          className="font-normal opacity-75"
        >
           {car.desc}
        </Typography>
      </CardBody>
      <CardFooter className="pt-0">
        <Button
          ripple={false}
          fullWidth={true}
          className="bg-blue-gray-900/10 text-blue-gray-900 shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100"
        >
         More info
        </Button>
      </CardFooter>
    </Card>
     ))}
    </div>
  )
}

export default Cars
