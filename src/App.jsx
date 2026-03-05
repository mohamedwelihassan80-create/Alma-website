import './App.css'

function App() {

  return (
    <>
    <div className="bg-[url('/images/car.jpg')] bg-cover bg-center h-80 w-110"> This is a car image
    </div>
    <h1 className ="bg-gradient-to-r from-blue-500 to-yellow-600"> This is a gradient
    </h1>
    <div className='bg-yellow-500'> Box1</div>
    <p className=' bg-blue-400 text-red-500 text-2xl'>This is a white text</p>

    <div className='bg-red-400 mt-[15px] p-4'>lesson is about padding</div>
    <p className='border border-purple-500 rounded-lg'>This is a  border</p>
    <div className='flex flex-col'>Hello world</div>
    <h1 className='grid grid-rows-4'>This is a react class</h1>
    

  </>
    
    
  );
  }

export default App;
