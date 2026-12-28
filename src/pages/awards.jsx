import Footer from "../components/footer.jsx";
import Option from "../components/option.jsx";
import deansList from "../assets/docs/deans-list.pdf";
import bestFyp from "../assets/docs/best-fyp.pdf";

export default function Awards() {
  return (
    <div className="awards-page">
      <h1 className="projects-title">awards.</h1>
      <section className="text-options">
        <Option
          title="deans list award."
          detail="Xiamen University, 2024"
          href={deansList}
        />
        <Option
          title="best fyp(2nd)."
          detail="best final year project, Xiamen University, 2024"
          href={bestFyp}
        />
      </section>
      <Footer />
    </div>
  );
}
