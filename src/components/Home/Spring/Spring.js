import { useRef } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { Leva, useControls } from 'leva';



export default function ServicesDataFetch({ servicesData }) {
    const cardRef = useRef(null);

    const config = useControls(
        {
            mass: 1,
            tension: 170,
            friction: 26,
            clamp: false,
            precision: 0.01,
            velocity: 0,
        },
        { hidden: true } // <-- hides the panel
    );

    const [{ xys }, api] = useSpring(() => ({ xys: [0, 0, 1], config }));

    const handleMouseLeave = () =>
        api.start({ xys: [0, 0, 1] });

    const handleMouseMove = e => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        api.start({
            xys: calc(e.clientX, e.clientY, rect),
        });
    };

    const { title, description, image } = servicesData;


    return (
        <>
            <Leva hidden />
            <animated.div
                ref={cardRef}
                style={{ transform: xys.to(trans) }}
                onMouseLeave={handleMouseLeave}
                onMouseMove={handleMouseMove}
            >


                <div className=' lg:hover:shadow-xl  shadow-xl lg:shadow-none py-10 px-10 rounded-2xl flex flex-col items-center text-center transition'>

                    <img src={require('../../../images/icons/' + image)} className='h-20' alt="" />
                    <h3 className='font-semibold text-xl'>{title}</h3>
                    <p>{description}</p>
                </div>


            </animated.div>
        </>

    );
}
const calc = (x, y, rect) => [
    -(y - rect.top - rect.height / 2) / 5,
    (x - rect.left - rect.width / 2) / 5,
    1.4,
];

const trans = (x, y, s) =>
    `perspective(600px) rotateX(${x}deg) rotateY(${y}deg) scale(${s})`;

