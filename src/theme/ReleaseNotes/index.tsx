import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import classNames from 'classnames';
import BrowserOnly from '@docusaurus/BrowserOnly';
import styles from './styles.module.css';

type Release = { number: string; notes: string };

export default function ReleaseNotes({ url }: { url: string }) {
  const [releaseNotes, setReleaseNotes] = useState<Release[]>();

  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(response.statusText);
        return response.text();
      })
      .then((changelog) => {
        const releases = changelog
          .split(/^#{1,3} (?=\[?v?\d+\.)/m)
          .slice(1)
          .map((section) => {
            const [heading, ...lines] = section.split(/\r?\n/);
            return { number: heading, notes: lines.join('\n') };
          })
          .filter(({ number }) => !number.includes('Not Published'));
        setReleaseNotes(releases);
      })
      .catch(() => {
        if (!controller.signal.aborted) setReleaseNotes([]);
      });
    return () => controller.abort();
  }, [url]);

  return (
    <BrowserOnly fallback={<div>Release notes not supported</div>}>
      {() => {
        if (!releaseNotes) {
          return <h2>Loading release notes...</h2>;
        }
        if (releaseNotes.length === 0) {
          return <p>Release notes unavailable.</p>;
        }
        return (
          <div>
            {releaseNotes.map((version, index) => (
              <details open={index === 0} key={version.number}>
                <summary className={classNames(styles.summary)}>
                  <h3>{version.number}</h3>
                </summary>
                <ReactMarkdown>{version.notes}</ReactMarkdown>
              </details>
            ))}
          </div>
        );
      }}
    </BrowserOnly>
  );
}
