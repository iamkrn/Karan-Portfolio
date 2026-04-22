const SectionTitle = ({ title, highlight, description, center = true }) => {
  return (
    <div className={`${center ? "text-center" : "text-left"} mb-12`}>

      {/* Title */}
      <h2 className="text-2xl md:text-4xl font-semibold leading-tight">
        {title}{" "}
        {highlight && (
          <span className="bg-linear-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {/* Description */}
      {description && (
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm md:text-base">
          {description}
        </p>
      )}

    </div>
  );
};

export default SectionTitle;