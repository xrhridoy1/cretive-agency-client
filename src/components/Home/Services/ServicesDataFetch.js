
export default function ServicesDataFetch({ servicesData, handleClick }) {
    const { title, description, image, _id } = servicesData;
    const { contentType, data } = image;
    return (


        <div
            onClick={() => handleClick(_id)}
            className=' lg:hover:shadow-xl hover:cursor-pointer shadow-xl lg:shadow-none py-10 px-10 rounded-2xl flex flex-col items-center text-center transition'
        >
            <img src={`data:${contentType};base64,${data}`}
                className='h-20' alt="" />
            <h3 className='font-semibold text-xl'>{title}</h3>
            <p className="text-slate-500">{description}</p>
        </div>

    );
}