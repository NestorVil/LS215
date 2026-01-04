"use strict";

let studentScores = {
  student1: {
    id: 123456789,
    scores: {
      exams: [90, 95, 100, 80],
      exercises: [20, 15, 10, 19, 15],
    },
  },
  student2: {
    id: 123456799,
    scores: {
      exams: [50, 70, 90, 100],
      exercises: [0, 15, 20, 15, 15],
    },
  },
  student3: {
    id: 123457789,
    scores: {
      exams: [88, 87, 88, 89],
      exercises: [10, 20, 10, 19, 18],
    },
  },
  student4: {
    id: 112233445,
    scores: {
      exams: [100, 100, 100, 100],
      exercises: [10, 15, 10, 10, 15],
    },
  },
  student5: {
    id: 112233446,
    scores: {
      exams: [50, 80, 60, 90],
      exercises: [10, 0, 10, 10, 0],
    },
  },
};

function getExamOrGradeSum(studentDetails, activity) {
  return studentDetails.map(({ scores }) => {
    return scores[activity].reduce((innerT, innerS) => innerT + innerS, 0);
  });
}

function getnumericGrades(examTotals, exerciseTotals) {
  const examWeight = 65;
  const exercisesWeight = 35;

  return examTotals.map((score, idx) => [score, exerciseTotals[idx]])
    .map(([ examGrade, exerciseGrade ]) => {
      examGrade = (examGrade / 400) * examWeight;
      exerciseGrade = (exerciseGrade / 100) * exercisesWeight;
      return Math.round(examGrade + exerciseGrade);
    });
}

function getLetterGrade(grade) {
  if (grade >= 93) {
    return 'A';
  } else if (grade >= 85) {
    return 'B';
  } else if (grade >= 77) {
    return 'C';
  } else if (grade >= 68) {
    return 'D';
  } else {
    return 'F';
  }
}

function getZippedExams(studentDetails) {
  studentDetails = studentDetails.map(({ scores }) => scores.exams);
  const zippedScore = [];

  studentDetails.forEach(scoreArray => {
    scoreArray.forEach((score, idx) => {
      if (!Array.isArray(zippedScore[idx])) {
        zippedScore[idx] = [];
      }

      zippedScore[idx].push(score);
    });
  });

  return zippedScore;
}

function getAverageExamScore(scores) {
  return scores.reduce((total, score) => total + score, 0) / scores.length;
}

function getExamQualities(zippedExames) {
  return zippedExames.map(examArray => {
    return {
      average: getAverageExamScore(examArray),
      minimum: Math.min(...examArray),
      maximum: Math.max(...examArray),
    };
  });
}

function generateClassRecordSummary(scores) {
  const studentDetails = Object.values(scores);

  const examTotals = getExamOrGradeSum(studentDetails, 'exams');
  const exerciseTotals = getExamOrGradeSum(studentDetails, 'exercises');
  const numericGrades = getnumericGrades(examTotals, exerciseTotals);
  const zippedExames = getZippedExams(studentDetails);

  const studentGrades = numericGrades.map(score => `${score} (${getLetterGrade(score)})`);
  const exams = getExamQualities(zippedExames);

  return {
    studentGrades,
    exams,
  };
}

console.log(generateClassRecordSummary(studentScores));

// returns:
// {
//   studentGrades: [ '87 (B)', '73 (D)', '84 (C)', '86 (B)', '56 (F)' ],
//   exams: [
//     { average: 75.6, minimum: 50, maximum: 100 },
//     { average: 86.4, minimum: 70, maximum: 100 },
//     { average: 87.6, minimum: 60, maximum: 100 },
//     { average: 91.8, minimum: 80, maximum: 100 },
//   ],
// }