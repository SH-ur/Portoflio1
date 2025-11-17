export const Image = ({ imgUrl, className, withDiv, divClass }) => {
  return (
    <>
      {withDiv == true ? (
        <div className={divClass}>
          <image src={imgUrl} className={className} />
        </div>
      ) : (
        <image src={imgUrl} className={className} />
      )}
    </>
  );
};
