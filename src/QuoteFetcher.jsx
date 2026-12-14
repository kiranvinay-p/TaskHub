import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";

const Card = styled.section`
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

const CardHeading = styled.h3`
  margin-top: 0;
  color: #333;
`;

const pulse = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.4; }
  100% { opacity: 1; }
`;

const LoadingText = styled.p`
  color: #777;
  animation: ${pulse} 1.5s infinite;
`;

const StatusText = styled.p`
  color: ${(props) => (props.variant === "error" ? "red" : "#777")};
`;

const Quote = styled.blockquote`
  margin: 0;
  padding: 15px;
  border-left: 4px solid #6366f1;
  background: #f5f3ff;
  border-radius: 6px;
`;

const QuoteText = styled.p`
  font-style: italic;
  line-height: 1.6;
  color: #333;
`;

const QuoteAuthor = styled.footer`
  font-size: 13px;
  text-transform: uppercase;
  color: #777;
`;

export default function QuoteFetcher() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchQuote = async () => {
      try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        // Important: allow mocked responses without an "ok" property.
        if (response.ok === false) {
          throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        if (!cancelled) {
          setQuote(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    };

    fetchQuote();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Card>
      <CardHeading>Motivational Quote</CardHeading>

      {loading && <LoadingText>Fetching Inspiration...</LoadingText>}

      {error && (
        <StatusText variant="error">
          Error: Unable to fetch the quote.
        </StatusText>
      )}

      {quote && !loading && !error && (
        <Quote>
          <QuoteText>{quote.content || quote.quote}</QuoteText>

          <QuoteAuthor>— {quote.author}</QuoteAuthor>
        </Quote>
      )}
    </Card>
  );
}
