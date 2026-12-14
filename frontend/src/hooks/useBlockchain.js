import { useEffect, useState } from "react";
import { id } from "ethers";
import { useAuth } from "../context/AuthContext";

export default function useBlockchain() {
  const { contract } = useAuth();

  const [article, setArticle] = useState(null);
  const [breakdown, setBreakdown] = useState(null);
  const [risk, setRisk] = useState(null);

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(
    "Connect your wallet to continue."
  );
  const [txHash, setTxHash] = useState("");

  const toNumber = (value) => Number(value ?? 0);

  const load = async (newsId, current = contract) => {
    if (!current) {
      setNotice("Connect wallet first.");
      return;
    }

    try {
      setBusy(true);

      const [record, score, propagation] = await Promise.all([
        current.getNews(newsId),
        current.calculateTrustScore(newsId),
        current.calculatePropagationRisk(newsId),
      ]);

      setArticle(record);
      setBreakdown(score);
      setRisk(toNumber(propagation));

      setNotice(`Loaded News #${newsId}`);
    } catch (error) {
      console.error(error);
      setNotice(error.shortMessage || error.message);
    } finally {
      setBusy(false);
    }
  };

  const act = async (kind, newsId, value) => {
    if (!contract) {
      setNotice("Connect wallet first.");
      return;
    }

    try {
      setBusy(true);

      let transaction;

      if (kind === "vote") {
        transaction = await contract.castVote(newsId, value);
      }

      if (kind === "review") {
        transaction = await contract.submitExpertReview(
          newsId,
          value
        );
      }

      if (kind === "report") {
        transaction = await contract.reportFakeNews(newsId);
      }

      await transaction.wait();

      setTxHash(transaction.hash);

      setNotice("Transaction confirmed.");

      await load(newsId);
    } catch (error) {
      console.error(error);
      setNotice(error.shortMessage || error.message);
    } finally {
      setBusy(false);
    }
  };

  // ---------------- SUBMIT NEWS ----------------

  const submit = async ({
    article: ipfsHash,
    category,
    metadata,
  }) => {
    if (!contract) {
      setNotice("Connect wallet first.");
      return;
    }

    try {
      setBusy(true);

      const newsHash = id(ipfsHash);

      const transaction = await contract.submitNews(
        newsHash,
        category,
        metadata
      );

      const receipt = await transaction.wait();

      setTxHash(transaction.hash);

      const event = receipt.logs
        .map((log) => {
          try {
            return contract.interface.parseLog(log);
          } catch {
            return null;
          }
        })
        .find(
          (log) => log?.name === "NewsSubmitted"
        );

      setNotice("News submitted successfully!");

      if (event) {
        await load(Number(event.args.newsId));
      }
    } catch (error) {
      console.error(error);
      setNotice(error.shortMessage || error.message);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (contract) {
      load(1);
    }
  }, [contract]);

  return {
    article,
    breakdown,
    risk,
    busy,
    notice,
    txHash,
    load,
    act,
    submit,
  };
}