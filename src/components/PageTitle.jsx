import useDocumentTitle from "../hooks/useDocumentTitle";

function PageTitle({ title, description }) {
  useDocumentTitle(title);

  return (
    <div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}

export default PageTitle;