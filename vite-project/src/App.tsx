/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import "./App.css";

function App() {
  // const handleSubmit = (event: any) => {
  //   event.preventDefault();
  //   const formEl = event.currentTarget;
  //   const formData = new FormData(formEl);
  //   console.log(formData); // FormData { 'email' => 'joe@gmail.com', 'password' => '123' }
  //   const email = formData.get("email");
  //   const password = formData.get("password");
  //   console.log(email, password);
  //   formEl.reset();
  // };

  function signUp(formData: any) {
    // const email = formData.get("email");
    // const password = formData.get("password");
    // const status = formData.get("employmentStatus");
    // //Use getAll() to get multiple values
    // const diaryRestrictions = formData.getAll("diaryRestrictions");
    // const favColor = formData.get("favColor");

    // console.log(email, password, status, diaryRestrictions, favColor);

    //====================================================================//
    //====================BEST WAY TO GET ALL INPUTS======================//
    //====================================================================//

    console.log(Object.fromEntries(formData));
    const data = Object.fromEntries(formData);
    // //Use getAll() to get multiple values
    const diaryData = formData.getAll("diaryRestrictions");
    //console.log(data, diaryData);
    const allData = {
      ...data,
      diaryRestrictions: diaryData,
    };
    console.log(allData);
  }

  return (
    <section>
      <h1>Signup form</h1>
      {/* <form method="post" onSubmit={handleSubmit}> */}
      <form action={signUp}>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          name="email"
          defaultValue={"joe@schmoe.com"}
          placeholder="joe@gmail.com"
          id="email"
        />

        <label htmlFor="password">Password:</label>
        <input
          defaultValue={"123456"}
          type="password"
          name="password"
          id="password"
        />

        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          defaultValue={"This is a description"}
          name="description"
        ></textarea>

        <fieldset>
          <legend>Employement Status:</legend>
          <label>
            <input
              type="radio"
              value="unemployed"
              defaultChecked={true}
              name="employmentStatus"
            />
            Unemployed
          </label>

          <label>
            <input type="radio" value="part-time" name="employmentStatus" />
            Part-time
          </label>

          <label>
            <input type="radio" value="full-time" name="employmentStatus" />
            Full-time
          </label>
        </fieldset>

        <fieldset>
          <legend>Diary restrictions:</legend>
          <label>
            <input
              type="checkbox"
              value="kosher"
              defaultChecked={true}
              name="diaryRestrictions"
            />
            Kosher
          </label>

          <label>
            <input type="checkbox" value="vegan" name="diaryRestrictions" />
            Vegan
          </label>

          <label>
            <input
              type="checkbox"
              value="gluten-free"
              name="diaryRestrictions"
            />
            Gluten-free
          </label>
        </fieldset>

        <label htmlFor="favColor">What is your favorite color?</label>
        <select id="favColor" name="favColor" required defaultValue={""}>
          <option value={""} disabled>
            -- Choose a color --
          </option>
          <option value="red">Red</option>
          <option value="green">Green</option>
          <option value="blue">Blue</option>
        </select>

        <button>Submit</button>
      </form>
    </section>
  );
}
export default App;
