interface ExperienceCardProps {
  title: string;
  titleLink?: string;
  dates: string | React.ReactNode;
  description: string | React.ReactNode;
  referenceSpan?: string;
}

const ExperienceCard = ({
  title,
  titleLink,
  dates,
  description,
  referenceSpan,
}: ExperienceCardProps) => {
  return (
    <section className="mb-2">
      {/* When printing, never leave a card's header (or its reference line) alone at the
          bottom of a page: the page break goes before the card instead. */}
      <header className="flex self-center break-after-avoid">
        {titleLink ? (
          <a href={titleLink}>
            <h3 className="text-lg font-semibold text-gray-900 mr-4 bg-gray-300 p-2 rounded-t-md">
              {title}
            </h3>
          </a>
        ) : (
          <h3 className="text-lg font-semibold text-gray-900 mr-4 bg-gray-300 p-2 rounded-t-md">
            {title}
          </h3>
        )}

        <p className="leading-normal text-md text-gray-800 mt-2">{dates}</p>
      </header>
      {/* a <div>, not a <p>: a <p> cannot hold the <div> below (hydration #418) */}
      <div className="mt-2.1 text-md text-gray-700 leading-normal">
        {referenceSpan && (
          <span className="flex px-4  bg-gray-300 break-after-avoid">
            {referenceSpan}
          </span>
        )}
        <div className=" border-2 border-gray-300 rounded-b-md p-1">
          {description}
        </div>
      </div>
    </section>
  );
};

export default ExperienceCard;
