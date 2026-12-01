interface PlaceholderSectionProps {
  title: string;
}

const PlaceholderSection = ({ title }: PlaceholderSectionProps) => {
  return (
    <div className="py-10 text-center space-y-2 border border-dashed border-gray-200 rounded-xl bg-slate-50/50">
      <p className="text-sm font-bold text-gray-700">{title}</p>
      <p className="text-xs text-gray-500">
        This section is a placeholder for now. Fields will be added once the
        section design is shared.
      </p>
    </div>
  );
};

export default PlaceholderSection;
