
export const Cards = ({cardsDivClass, projectOrCertify, cardDivClass, data}) => {
  return (
    <div className={cardsDivClass}>
      {data?.map((project) => (
        <Card key={Math.random() * 10000} project={project} cardDivClass projectOrCertify />
      ))}
    </div>
  );
};
