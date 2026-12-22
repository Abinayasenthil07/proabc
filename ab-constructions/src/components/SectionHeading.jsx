function SectionHeading({ eyebrow, title, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5B82E]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl font-bold uppercase text-white sm:text-5xl">
        {title}
      </h2>
    </div>
  )
}

export default SectionHeading
