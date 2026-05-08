/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
import { CVData, TemplateId } from '../types';

// Register fonts for high quality
Font.register({
  family: 'Inter',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGkyZfJvOXA.woff', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6yZfJvOXA.woff', fontWeight: 500 },
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuymZfJvOXA.woff', fontWeight: 700 },
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuG60mZfJvOXA.woff', fontWeight: 900 },
  ]
});

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontFamily: 'Inter',
    color: '#1a1a1a',
  },
  header: {
    marginBottom: 30,
    borderBottom: '1.5pt solid #eee',
    paddingBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 900,
    letterSpacing: -1,
    color: '#2563eb',
    textTransform: 'uppercase',
  },
  jobTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: '#64748b',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 15,
    gap: 15,
  },
  contactItem: {
    fontSize: 9,
    color: '#475569',
    fontWeight: 500,
  },
  summary: {
    fontSize: 10,
    lineHeight: 1.5,
    marginTop: 15,
    color: '#334155',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 900,
    color: '#2563eb',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    borderBottom: '0.5pt solid #e2e8f0',
    paddingBottom: 4,
  },
  expItem: {
    marginBottom: 15,
  },
  expHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 2,
  },
  posTitle: {
    fontSize: 11,
    fontWeight: 700,
    color: '#1e293b',
  },
  date: {
    fontSize: 9,
    fontWeight: 700,
    color: '#94a3b8',
  },
  company: {
    fontSize: 10,
    fontWeight: 500,
    color: '#64748b',
    marginBottom: 5,
    fontStyle: 'italic',
  },
  bulletPoint: {
    fontSize: 10,
    lineHeight: 1.4,
    color: '#334155',
    marginLeft: 10,
    marginBottom: 2,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillTag: {
    fontSize: 9,
    fontWeight: 700,
    backgroundColor: '#f1f5f9',
    padding: '4 8',
    borderRadius: 4,
    color: '#475569',
  }
});

interface Props {
  data: CVData;
  templateId: TemplateId;
  accentColor: string;
}

export const PDFDocument: React.FC<Props> = ({ data, templateId, accentColor }) => {
  const { personalInfo, experiences, education, certifications, skills, languages } = data;

  return (
    <Document title={`${personalInfo.fullName} - Resume`}>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.name, { color: accentColor }]}>{personalInfo.fullName}</Text>
          <Text style={styles.jobTitle}>{personalInfo.jobTitle}</Text>
          <View style={styles.contactGrid}>
            {personalInfo.email && <Text style={styles.contactItem}>{personalInfo.email}</Text>}
            {personalInfo.phone && <Text style={styles.contactItem}>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text style={styles.contactItem}>{personalInfo.location}</Text>}
            {personalInfo.linkedin && <Text style={styles.contactItem}>{personalInfo.linkedin}</Text>}
            {personalInfo.github && <Text style={styles.contactItem}>{personalInfo.github}</Text>}
            {personalInfo.twitter && <Text style={styles.contactItem}>{personalInfo.twitter} </Text>}
          </View>
          <Text style={styles.summary}>{personalInfo.summary}</Text>
        </View>

        {/* Experience */}
        {experiences.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: accentColor, borderBottomColor: accentColor + '20' }]}>Work Experience</Text>
            {experiences.map((exp) => (
              <View key={exp.id} style={styles.expItem}>
                <View style={styles.expHeader}>
                  <Text style={styles.posTitle}>{exp.position}</Text>
                  <Text style={styles.date}>{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</Text>
                </View>
                <Text style={styles.company}>{exp.company}, {exp.location}</Text>
                {exp.description.split('\n').map((line, i) => (
                  <Text key={i} style={styles.bulletPoint}>{line.startsWith('•') ? line : `• ${line}`}</Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: accentColor, borderBottomColor: accentColor + '20' }]}>Education</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.expItem}>
                <View style={styles.expHeader}>
                  <Text style={styles.posTitle}>{edu.degree}</Text>
                  <Text style={styles.date}>{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</Text>
                </View>
                <Text style={styles.company}>{edu.school}</Text>
                {edu.description && <Text style={styles.bulletPoint}>• {edu.description}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: accentColor, borderBottomColor: accentColor + '20' }]}>Skills</Text>
            <View style={styles.skillsGrid}>
              {skills.map((skill) => (
                <Text key={skill.id} style={styles.skillTag}>{skill.name}</Text>
              ))}
            </View>
          </View>
        )}

        {/* Languages & Certifications */}
        <View style={{ flexDirection: 'row', gap: 40 }}>
           {languages.length > 0 && (
              <View style={{ flex: 1 }}>
                <Text style={[styles.sectionTitle, { color: accentColor, borderBottomColor: accentColor + '20' }]}>Languages</Text>
                <View style={{ gap: 4 }}>
                  {languages.map(lang => (
                    <Text key={lang.id} style={{ fontSize: 9 }}>
                      <Text style={{ fontWeight: 700 }}>{lang.name}: </Text>
                      <Text style={{ fontStyle: 'italic', color: '#64748b' }}>{lang.level}</Text>
                    </Text>
                  ))}
                </View>
              </View>
           )}
           {certifications.length > 0 && (
              <View style={{ flex: 1 }}>
                <Text style={[styles.sectionTitle, { color: accentColor, borderBottomColor: accentColor + '20' }]}>Certifications</Text>
                <View style={{ gap: 4 }}>
                  {certifications.map(cert => (
                    <Text key={cert.id} style={{ fontSize: 9 }}>
                      <Text style={{ fontWeight: 700 }}>{cert.name} </Text>
                      <Text style={{ color: '#64748b' }}>- {cert.issuer}</Text>
                    </Text>
                  ))}
                </View>
              </View>
           )}
        </View>
      </Page>
    </Document>
  );
};
