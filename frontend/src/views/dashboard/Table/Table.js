import React, { useState } from "react";
import { Button, ButtonGroup } from "@mui/material";
import Pagination from "@mui/material/Pagination";
import { styled } from "@mui/system";
import styles from "./Table.module.css";
import Reviewstab from "./reviewstab";

const buttons = [{ No: 20 }, { No: 40 }, { No: 60 }];

const Table = ({ results, predictionResult }) => {
  const [active, setactive] = useState(0);
  const [page, setPage] = useState(1);
  const [linesPerPage, setLinesPerPage] = useState(20);

  const handleChange = (event, i) => {
    setLinesPerPage(event.target.value);
    setactive(i);
  };

  const data = results.map((result, index) => ({
    sampleSentence: result,
    sentimentAnalysis: predictionResult[index],
  }));

  const lastLineIndex = page * linesPerPage;
  const firstLineIndex = lastLineIndex - linesPerPage;
  const currentLists = data.slice(firstLineIndex, lastLineIndex);
  const count = Math.ceil(data.length / linesPerPage);
  return (
    <div className={styles.box}>
      <div className={styles.container}>
        <Reviewstab data={currentLists} />
        <div className={styles.underTable}>
          <div className={styles.chooseRows}>
            Lines per page:&nbsp;&nbsp;
            {buttons.map((btn, index) => {
              return (
                <ButtonGroup
                  className={styles.btngroup}
                  variant="text"
                  aria-label="text button group"
                >
                  <Button
                    value={btn.No}
                    className={
                      active === index
                        ? `${styles.btn} ${styles.activebtn}`
                        : styles.btn
                    }
                    key={index}
                    onClick={(event) => handleChange(event, index)}
                  >
                    {btn.No}
                  </Button>
                </ButtonGroup>
              );
            })}
          </div>
          <div className={styles.pagination}>
            <Pagination
              showFirstButton
              showLastButton
              size="small"
              shape="rounded"
              count={count}
              color="info"
              onChange={(event, value) => setPage(value)}
              totalLines={data.length}
              LinesPerPage={linesPerPage}
              setCurrentPage={setPage}
              currentPage={page}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Table;
