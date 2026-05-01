function FeedbackBanner({ error, toast }) {
  return (
    <>
      {error ? <div className="banner banner-error">{error}</div> : null}
      {toast ? <div className="banner banner-success">{toast}</div> : null}
    </>
  );
}

export default FeedbackBanner;
