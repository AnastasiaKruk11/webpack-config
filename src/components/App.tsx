import './App.module.css';
import Image from '../assets/image.png';

export const App = () => {
    return (
        <>
            <div>
                Hello
            </div>
            <div><img src={Image} width='250px'></img></div>
        </>
    )
}