import { pool } from "../../config/db";

const createBooking = async (payload : Record<string, unknown>) =>{
  const {customer_id, vehicle_id, rent_start_date , rent_end_date} = payload;

  const startDate = new Date(rent_start_date as string);
  const endDate = new Date(rent_end_date as string);

  const currentVehicle = await pool.query('SELECT * FROM vehicles WHERE id = $1', [vehicle_id]);

  const { daily_rent_price } = currentVehicle.rows[0];

  const numOfDays =endDate.getTime() - startDate.getTime()
  const number_of_days = numOfDays/(1000 * 60 * 60 * 24)

  let total_price = daily_rent_price * number_of_days

  const result = await pool.query(`INSERT INTO bookings(customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status) VALUES($1, $2, $3, $4 , $5, $6) RETURNING *`,
    [customer_id, vehicle_id, startDate, endDate, total_price, "active"] );

  await pool.query(`UPDATE vehicles SET availability_status=$1 WHERE id=$2 RETURNING *`,
         ["booked",vehicle_id]);

  const newResult = result.rows[0]

  return {
    "id": newResult.id,
    "customer_id": newResult.customer_id,
    "vehicle_id": newResult.vehicle_id,
    "rent_start_date": newResult.rent_start_date,
    "rent_end_date": newResult.rent_end_date,
    "total_price": newResult.total_price,
    "status": newResult.status,
    "vehicle": {
      "vehicle_name": currentVehicle.rows[0].vehicle_name,
      "daily_rent_price": currentVehicle.rows[0].daily_rent_price
    }
  };
}

const getAllBooking = async ()=>{
 const result = await pool.query('SELECT * FROM bookings');
 return result;
}


const getSingleBooking = async (id: string) =>{
  const result = pool.query('SELECT * FROM bookings WHERE id = $1', [id]);
  return result;
}

const updateBooking = async (id : string, vehicle_name :string, type :string, registration_number :string, daily_rent_price : number, availability_status : string ) => {
  const result = await pool.query(`UPDATE bookings SET vehicle_name=$1, type=$2, registration_number=$3, daily_rent_price=$4, availability_status=$5 WHERE id=$6 RETURNING *`,
   [vehicle_name, type, registration_number, daily_rent_price, availability_status,id]);
  return result;
}

const deleteBooking = async(id : string) =>{
  const result = await pool.query('DELETE FROM bookings WHERE id = $1', [id]);
  return result;
}

export const bookingServices = {
  createBooking,
  getAllBooking,
  getSingleBooking,
  updateBooking,
  deleteBooking
}