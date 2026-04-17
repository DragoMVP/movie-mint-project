import { useEffect, useState } from "react";

export const useFetch = (service, deps = []) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);

    service()
      .then((response) => {
        if (active) {
          setData(response);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, deps);

  return { data, loading, error, setData };
};
