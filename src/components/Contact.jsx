import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

const ImageClipBox = ({ src, clipClass }) => (
  <div className={clipClass}>
    <img src={src} draggable="false"/>
  </div>
);

const Contact = () => {
  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden lg:block lg:left-20 lg:w-96">
          <ImageClipBox
            src={`${import.meta.env.BASE_URL}img/what-we-do-conf-event-1.jpg`}
            clipClass="contact-clip-path-1"
          />
          <ImageClipBox
            src={`${import.meta.env.BASE_URL}img/what-we-do-conf-event-2.jpg`}
            clipClass="contact-clip-path-2 lg:translate-y-4 translate-y-60"
          />
        </div>

        <div className="hidden absolute -top-40  w-60 sm:top-1/2 md:left-auto md:right-10 lg:block lg:top-0 lg:w-80">
          <ImageClipBox
            src={`${import.meta.env.BASE_URL}img/what-we-do-conf-event-3.jpg`}
            clipClass="contact-clip-path-3 md:scale-125"
          />
        </div>

        <div className="flex flex-col items-center text-center">
          <p className="mb-10 font-general text-[10px] uppercase">
            What we Believe
          </p>

          <AnimatedTitle
            title="Our vision is to show the <b>power</b> of <b>humanity</b> in business"
            className="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
          />
          <p className="lg:bg-black z-10 rounded-lg  mt-6 max-w-lg text-center font-circular-web text-violet-50 text-lg font-bold md:text-center">In a digitised age, it’s more important than ever to put real-world human connections back at the heart of professional interactions. Our events are inspired by the idea that good business comes from great relationships.</p>
          <Button title="contact us" containerClass="mt-10 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default Contact;
