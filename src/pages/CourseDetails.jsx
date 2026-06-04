import { useContext } from "react";
import { useParams } from "react-router-dom";
import { CoursesContext } from "../context/CoursesContext";



function CourseDetails() {
  const { id } = useParams();
  const { courses } = useContext(CoursesContext);

  const course = courses.find((item) => item.id === id);

  if (!course) {
    return <h1>Course Not Found</h1>;
  }

  const addToCart = async () => {
    try {
      await fetch("http://localhost:3000/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(course),
      });

      alert("محصول به سبد اضافه شد");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-10">
      <img
        src={course.imageUrl}
        alt={course.title}
        className="w-full max-w-md rounded-lg"
      />

      <h1 className="text-3xl font-bold mt-5">
        {course.title}
      </h1>

      <p className="mt-3">
        {course.description}
      </p>

      <p className="font-bold mt-3">
        {course.price} تومان
      </p>

      <button
        onClick={addToCart}
        className="mt-5 bg-green-500 text-white px-4 py-2 rounded"
      >
        افزودن به سبد خرید
      </button>
    </div>
  );
}

export default CourseDetails;