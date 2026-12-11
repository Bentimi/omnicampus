import { useAuth } from "../../context/AuthContext";
import logo from '../../assets/logo.png';


const BackView = () => {
  const { user } = useAuth();
  return (
    <div
    className='h-[17rem]'
    >
      <div className='w-full h-20 bg-blue-950 rounded-t-lg p-3 flex justify-between items-center'>
      <div className='flex space-x-1 items-center'>
            <img src={logo} className='h-30 w-20 object-center' loading='lazy' alt="logo" srcset="" />
            <h1 className='font-semibold text-omni-light text-xl text-end capitalize'>
              OmniCampus Institute
            </h1>
            </div>
      </div>
      <div className="ps-3">
       {/* <div className="">
       <img src={logo} className='h-30 w-20 object-center' loading='lazy' alt="logo" srcset="" />
       </div> */}
       <div>
        <h1 className="text-center font-bold text-xl underline uppercase">Note</h1>
        <ol className="list-decimal font-semibold px-5">
          <li>This Identity Card must have to hold on nick at the time of enter {user?.role === 'student'? 'lecture room/class' : 'campus'} </li>
          <li>If the card lost, kindly contact to the helpline no. or center director.</li>
          <li>Another will be issused on paying <strong className="font-bold">10,000 naira</strong> only</li>
        </ol>
       </div>
       <div>
        <h1 className="font-bold uppercase underline">helpline: +234 123-4567-890</h1>
       </div>
      </div>

    </div>
  )
}

export default BackView 