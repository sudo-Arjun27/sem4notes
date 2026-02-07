import { useState } from "react";

import SemesterLanding from "./components/SemesterLanding";
import SubjectGrid from "./components/SubjectGrid";
import SubjectDetail from "./components/SubjectDetail";
import ViewerModal from "./components/ViewerModal";

import { sem3Subjects } from "./data/sem3";
import { sem4Subjects } from "./data/sem4";

export default function App() {
  const [semester, setSemester] = useState(null); // null | 3 | 4
  const [subject, setSubject] = useState(null);
  const [viewer, setViewer] = useState(null);

  // 1️⃣ LANDING PAGE
  if (!semester) {
    return <SemesterLanding onSelect={setSemester} />;
  }

const subjects =
  semester === 3
    ? sem3Subjects
    : sem4Subjects;


  // 2️⃣ SUBJECT DETAIL
  if (subject) {
    return (
      <>
        <SubjectDetail
          subject={subject}
          onBack={() => setSubject(null)}
          onOpen={setViewer}
          onChangeSemester={() => {
            setSubject(null);
            setSemester(null);
          }}
        />

        {viewer && (
          <ViewerModal
            title={viewer.title}
            src={viewer.src}
            onClose={() => setViewer(null)}
          />
        )}
      </>
    );
  }

  // 3️⃣ SUBJECT GRID
  return (
    <SubjectGrid
      subjects={subjects}
      onSelect={setSubject}
      onChangeSemester={() => {
        setSubject(null);
        setSemester(null);
      }}
    />
  );
}
