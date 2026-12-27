import React from 'react';
import { AppSettings, FrequencyOption, StudentRecord } from '../types';
import { LEARNING_AREAS } from '../defaults';

interface FichaPdfDocumentProps {
  student: StudentRecord;
  settings: AppSettings;
  previewScale?: number;
  withShadow?: boolean;
}

const PeruEmblemSvg: React.FC = () => (
  <svg
    viewBox="0 0 60 66"
    className="w-[24px] h-[27px] shrink-0"
    aria-hidden="true"
  >
    {/* Wreath outer */}
    <ellipse cx="30" cy="34" rx="26" ry="28" fill="none" stroke="#1b7a3d" strokeWidth="3.2" strokeDasharray="4 2" />
    {/* Crown top */}
    <ellipse cx="30" cy="8" rx="9" ry="5" fill="#1b7a3d" />
    {/* Shield outline */}
    <path
      d="M14 17 H46 V36 C46 47 30 56 30 56 C30 56 14 47 14 36 Z"
      fill="#ffffff"
      stroke="#b8860b"
      strokeWidth="2.2"
    />
    {/* Top left blue quadrant (vicuña) */}
    <path d="M15.2 18.2 H30 V33 H15.2 Z" fill="#4696cf" />
    <ellipse cx="22.6" cy="27.2" rx="3.2" ry="2" fill="#c79b5b" />
    <line x1="25" y1="26" x2="26.5" y2="22" stroke="#c79b5b" strokeWidth="1.5" />
    {/* Top right white quadrant (quina tree) */}
    <path d="M30 18.2 H44.8 V33 H30 Z" fill="#f8fafc" />
    <rect x="36.5" y="25" width="2" height="6" fill="#6b4423" />
    <circle cx="37.5" cy="23.5" r="3.8" fill="#1f7a38" />
    {/* Bottom red quadrant (cornucopia) */}
    <path d="M15.2 33 H44.8 V36 C44.8 45.8 30 54.4 30 54.4 C30 54.4 15.2 45.8 15.2 36 Z" fill="#d91023" />
    <path d="M23 39 Q30 35 37 42 Q32 45 25 43 Z" fill="#f4c430" />
    {/* Side flags */}
    <rect x="8" y="19" width="5" height="24" rx="1" fill="#d91023" />
    <rect x="47" y="19" width="5" height="24" rx="1" fill="#d91023" />
  </svg>
);

const OfficialHeader: React.FC<{ settings: AppSettings }> = ({ settings }) => (
  <table className="w-full" style={{ borderCollapse: 'collapse', marginBottom: '12px' }}>
    <tbody>
      <tr>
        <td
          style={{
            width: '32%',
            border: '0.8px solid #6b7280',
            padding: '5px 6px',
            verticalAlign: 'middle',
          }}
        >
          {settings.customLogoDataUrl ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={settings.customLogoDataUrl}
                alt="Logo oficial"
                style={{ maxHeight: '38px', maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                background: '#ffffff',
              }}
            >
              <PeruEmblemSvg />
              <div style={{ display: 'flex', flex: 1, height: '30px', minWidth: 0 }}>
                <div
                  style={{
                    backgroundColor: '#d91023',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '10.5px',
                    letterSpacing: '0.03em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 7px',
                    flexShrink: 0,
                  }}
                >
                  PERÚ
                </div>
                <div
                  style={{
                    backgroundColor: '#6d6e71',
                    color: '#ffffff',
                    fontSize: '8px',
                    lineHeight: '1.15',
                    fontWeight: 600,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '0 7px',
                    flex: 1,
                    borderLeft: '1.5px solid #ffffff',
                  }}
                >
                  <span>Ministerio</span>
                  <span>de Educación</span>
                </div>
              </div>
            </div>
          )}
        </td>
        <td
          style={{
            width: '54%',
            border: '0.8px solid #6b7280',
            padding: '5px 8px',
            textAlign: 'center',
            verticalAlign: 'middle',
          }}
        >
          <div style={{ fontSize: '8.5px', fontWeight: 700, marginBottom: '4px', color: '#111' }}>
            {settings.normaTitulo || 'NORMA TÉCNICA'}
          </div>
          <div
            style={{
              fontSize: '7.5px',
              lineHeight: '1.28',
              color: '#1f2937',
              textTransform: 'uppercase',
            }}
          >
            {settings.normaDescripcion}
          </div>
        </td>
        <td
          style={{
            width: '14%',
            border: '0.8px solid #6b7280',
            padding: '5px 6px',
            textAlign: 'center',
            verticalAlign: 'top',
          }}
        >
          <div style={{ fontSize: '8.5px', fontWeight: 700, marginBottom: '8px', color: '#111' }}>
            Código
          </div>
          <div style={{ fontSize: '8.5px', color: '#111' }}>{settings.codigo || '-'}</div>
        </td>
      </tr>
    </tbody>
  </table>
);

const SelectionMark: React.FC<{
  selected: boolean;
  style: AppSettings['markStyle'];
  children?: React.ReactNode;
}> = ({ selected, style, children }) => {
  const symbol = style === 'check' ? '✓' : 'X';
  const showBg = selected && style === 'highlight_x';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        minHeight: '34px',
        backgroundColor: showBg ? '#e2e8f0' : 'transparent',
        padding: '3px 5px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ fontSize: '9.5px', lineHeight: '1.22', fontWeight: selected ? 700 : 400 }}>
        {children}
      </div>
      {selected && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: '2px',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '15px',
              height: '15px',
              border: '1.4px solid #111111',
              fontSize: '10px',
              fontWeight: 900,
              lineHeight: 1,
              backgroundColor: '#ffffff',
              color: '#111111',
            }}
          >
            {symbol}
          </span>
        </div>
      )}
    </div>
  );
};

const MatrixCheckCell: React.FC<{
  selected: boolean;
  style: AppSettings['markStyle'];
}> = ({ selected, style }) => {
  const symbol = style === 'check' ? '✓' : 'X';
  const showBg = selected && style === 'highlight_x';

  return (
    <td
      style={{
        textAlign: 'center',
        verticalAlign: 'middle',
        backgroundColor: showBg ? '#e2e8f0' : 'transparent',
        fontSize: '13px',
        fontWeight: 900,
        padding: '4px',
        color: '#111111',
      }}
    >
      {selected ? symbol : ''}
    </td>
  );
};

export const FichaPdfDocument: React.FC<FichaPdfDocumentProps> = ({
  student,
  settings,
  previewScale = 1,
  withShadow = false,
}) => {
  const { datosGenerales, estudianteYFamilia, estudiante, aprendizaje, asistencia, conducta, barrerasYApoyos, recomendaciones } =
    student;

  const yearDisplay = datosGenerales.anio?.trim() || settings.anioDefecto?.trim() || '202___';
  const page1Footer = settings.pageNumbering === 'norma' ? 'Página 29 de 33' : 'Página 1 de 2';
  const page2Footer = settings.pageNumbering === 'norma' ? 'Página 30 de 33' : 'Página 2 de 2';

  const visibleAreas = LEARNING_AREAS.filter((area) =>
    (settings.visibleAreas ?? []).includes(area.key)
  );
  const areasToRender = visibleAreas.length > 0 ? visibleAreas : LEARNING_AREAS.slice(0, 7);

  const totalDescChars = areasToRender.reduce(
    (sum, a) => sum + (aprendizaje[a.key]?.descripcion?.length ?? 0),
    0
  );
  const isCompact =
    settings.densityMode === 'compact' ||
    (settings.densityMode === 'auto' && totalDescChars > 1300);

  const freqLabel = (val: FrequencyOption) => val;

  const sheetExtraClass = withShadow ? 'shadow-xl ring-1 ring-slate-300/70' : '';

  const sheets = (
    <div className={previewScale === 1 && !withShadow ? 'student-print-block' : 'contents'}>
      {/* ==================== PAGE 1 ==================== */}
      <section className={`ficha-sheet ficha-sheet-fixed ficha-sheet-page1 ${sheetExtraClass}`}>
        <div>
          <OfficialHeader settings={settings} />

          {/* Title */}
          <div style={{ textAlign: 'center', marginBottom: '10px', marginTop: '4px' }}>
            <div style={{ fontSize: '12.5px', fontWeight: 700, lineHeight: 1.25 }}>ANEXO N° 3</div>
            <div style={{ fontSize: '12.5px', fontWeight: 700, lineHeight: 1.25 }}>
              FICHA DE TRAYECTORIA EDUCATIVA DEL ESTUDIANTE
            </div>
            <div style={{ fontSize: '12px', fontWeight: 700, lineHeight: 1.3 }}>
              AÑO {yearDisplay}
            </div>
          </div>

          <p
            style={{
              fontSize: '10.5px',
              lineHeight: '1.3',
              margin: '0 0 9px 0',
              color: '#111111',
            }}
          >
            La presente ficha consigna información sobre tu estudiante respecto de su trayectoria en el año anterior.
          </p>

          {/* I. DATOS GENERALES */}
          <div
            style={{
              fontSize: '11.5px',
              fontWeight: 700,
              marginBottom: '5px',
              paddingLeft: '14px',
            }}
          >
            I.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;DATOS GENERALES
          </div>

          <table style={{ marginBottom: '13px', fontSize: '10px' }}>
            <tbody>
              <tr>
                <td style={{ width: '42%', padding: '4.5px 8px', fontWeight: 500 }}>
                  •&nbsp;&nbsp;NOMBRES Y APELLIDOS:
                </td>
                <td style={{ width: '58%', padding: '4.5px 8px', fontWeight: 700, fontSize: '10.5px' }}>
                  {datosGenerales.nombresApellidos}
                </td>
              </tr>
              <tr>
                <td style={{ padding: '4.5px 8px' }}>•&nbsp;&nbsp;EDAD:</td>
                <td style={{ padding: '4.5px 8px' }}>{datosGenerales.edad}</td>
              </tr>
              <tr>
                <td style={{ padding: '4.5px 8px' }}>•&nbsp;&nbsp;GRADO CURSADO:</td>
                <td style={{ padding: '4.5px 8px' }}>{datosGenerales.gradoCursado}</td>
              </tr>
              <tr>
                <td style={{ padding: '4.5px 8px', lineHeight: '1.25' }}>
                  ◆&nbsp;&nbsp;NÚMERO DE HERMANOS Y LUGAR
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;QUE OCUPA:
                </td>
                <td style={{ padding: '4.5px 8px', verticalAlign: 'middle' }}>
                  {datosGenerales.hermanosYLugar}
                </td>
              </tr>
            </tbody>
          </table>

          {/* II. ESTUDIANTE Y FAMILIA */}
          <div
            style={{
              fontSize: '11.5px',
              fontWeight: 700,
              marginBottom: '5px',
              paddingLeft: '14px',
            }}
          >
            II.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ESTUDIANTE Y FAMILIA
          </div>

          <table style={{ marginBottom: '14px', fontSize: '9.5px', tableLayout: 'fixed' }}>
            <thead>
              <tr>
                <th style={{ width: '25%', padding: '3px 5px', fontWeight: 700, textAlign: 'center' }}>
                  ÍTEMS
                </th>
                <th colSpan={3} style={{ width: '52%', padding: '3px 5px', fontWeight: 700, textAlign: 'center' }}>
                  Alternativas
                </th>
                <th style={{ width: '23%', padding: '3px 5px', fontWeight: 700, textAlign: 'center' }}>
                  Observaciones
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Row 1 */}
              <tr>
                <td style={{ padding: '4px 5px', lineHeight: '1.22' }}>
                  El estudiante vive con{' '}
                  <span style={{ fontStyle: 'italic' }}>(marque una o más alternativas)</span>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={estudianteYFamilia.viveCon.includes('madre')} style={settings.markStyle}>
                    Madre
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={estudianteYFamilia.viveCon.includes('padre')} style={settings.markStyle}>
                    Padre
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={estudianteYFamilia.viveCon.includes('otro')} style={settings.markStyle}>
                    Otro familiar o cuidador
                  </SelectionMark>
                </td>
                <td style={{ padding: '4px 5px', fontSize: '8.8px', lineHeight: '1.25', whiteSpace: 'pre-wrap' }}>
                  {estudianteYFamilia.viveConObs}
                </td>
              </tr>

              {/* Row 2 */}
              <tr>
                <td style={{ padding: '4px 5px', lineHeight: '1.22' }}>
                  La familia participa de las actividades del aula/ la escuela{' '}
                  <span style={{ fontStyle: 'italic' }}>(marque sólo una)</span>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.participaActividades) === 'siempre'} style={settings.markStyle}>
                    Siempre
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.participaActividades) === 'ocasionalmente'} style={settings.markStyle}>
                    Ocasionalmente
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.participaActividades) === 'casi_nunca'} style={settings.markStyle}>
                    Casi Nunca
                  </SelectionMark>
                </td>
                <td style={{ padding: '4px 5px', fontSize: '8.8px', lineHeight: '1.25', whiteSpace: 'pre-wrap' }}>
                  {estudianteYFamilia.participaActividadesObs}
                </td>
              </tr>

              {/* Row 3 */}
              <tr>
                <td style={{ padding: '4px 5px', lineHeight: '1.22' }}>
                  Existe una comunicación fluida entre el docente y la familia{' '}
                  <span style={{ fontStyle: 'italic' }}>(marque sólo una)</span>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.comunicacionFluida) === 'siempre'} style={settings.markStyle}>
                    Siempre
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.comunicacionFluida) === 'ocasionalmente'} style={settings.markStyle}>
                    Ocasionalmente
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.comunicacionFluida) === 'casi_nunca'} style={settings.markStyle}>
                    Casi Nunca
                  </SelectionMark>
                </td>
                <td style={{ padding: '4px 5px', fontSize: '8.8px', lineHeight: '1.25', whiteSpace: 'pre-wrap' }}>
                  {estudianteYFamilia.comunicacionFluidaObs}
                </td>
              </tr>

              {/* Row 4 */}
              <tr>
                <td style={{ padding: '4px 5px', lineHeight: '1.22' }}>
                  La situación familiar ha afectado el desenvolvimiento del estudiante en la escuela{' '}
                  <span style={{ fontStyle: 'italic' }}>(marque sólo una)</span>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark
                    selected={estudianteYFamilia.situacionFamiliarAfecta === 'aprendizajes_y_comportamiento'}
                    style={settings.markStyle}
                  >
                    Sí, en relación con sus aprendizajes y comportamiento
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark
                    selected={estudianteYFamilia.situacionFamiliarAfecta === 'comportamiento'}
                    style={settings.markStyle}
                  >
                    Sí, en relación con su comportamiento
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark
                    selected={estudianteYFamilia.situacionFamiliarAfecta === 'no_afectado'}
                    style={settings.markStyle}
                  >
                    No ha sido afectado
                  </SelectionMark>
                </td>
                <td style={{ padding: '4px 5px', fontSize: '8.8px', lineHeight: '1.25', whiteSpace: 'pre-wrap' }}>
                  {estudianteYFamilia.situacionFamiliarAfectaObs}
                </td>
              </tr>

              {/* Row 5 */}
              <tr>
                <td style={{ padding: '4px 5px', lineHeight: '1.22' }}>
                  La familia brinda apoyo específico al estudiante en relación a su aprendizaje y su comportamiento{' '}
                  <span style={{ fontStyle: 'italic' }}>(marque sólo una)</span>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.apoyoEspecifico) === 'siempre'} style={settings.markStyle}>
                    Siempre
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.apoyoEspecifico) === 'ocasionalmente'} style={settings.markStyle}>
                    Ocasionalmente
                  </SelectionMark>
                </td>
                <td style={{ padding: 0 }}>
                  <SelectionMark selected={freqLabel(estudianteYFamilia.apoyoEspecifico) === 'casi_nunca'} style={settings.markStyle}>
                    Casi Nunca
                  </SelectionMark>
                </td>
                <td style={{ padding: '4px 5px', fontSize: '8.8px', lineHeight: '1.25', whiteSpace: 'pre-wrap' }}>
                  {estudianteYFamilia.apoyoEspecificoObs}
                </td>
              </tr>
            </tbody>
          </table>

          {/* III. ESTUDIANTE */}
          <div
            style={{
              fontSize: '11.5px',
              fontWeight: 700,
              marginBottom: '8px',
              paddingLeft: '14px',
            }}
          >
            III.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ESTUDIANTE
          </div>

          <div style={{ marginBottom: '12px' }}>
            <div style={{ fontSize: '10.2px', marginBottom: '4px', color: '#111' }}>
              Fortalezas, cualidades o intereses destacados durante el año escolar
            </div>
            <div
              style={{
                border: '0.9px solid #111111',
                minHeight: '64px',
                padding: '6px 8px',
                fontSize: '9.5px',
                lineHeight: '1.35',
                whiteSpace: 'pre-wrap',
                boxSizing: 'border-box',
              }}
            >
              {estudiante.fortalezas}
            </div>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <div style={{ fontSize: '10.2px', marginBottom: '4px', color: '#111' }}>
              Debilidades, limitaciones, o necesidades (emocionales, físicas u otras) identificadas en el estudiante
            </div>
            <div
              style={{
                border: '0.9px solid #111111',
                minHeight: '64px',
                padding: '6px 8px',
                fontSize: '9.5px',
                lineHeight: '1.35',
                whiteSpace: 'pre-wrap',
                boxSizing: 'border-box',
              }}
            >
              {estudiante.debilidades}
            </div>
          </div>

          <div style={{ marginBottom: '8px' }}>
            <div style={{ fontSize: '10.2px', marginBottom: '4px', color: '#111' }}>
              Descripción de la relación del estudiante con sus compañeros en el aula, los recreos, y otras actividades.
            </div>
            <div
              style={{
                border: '0.9px solid #111111',
                minHeight: '64px',
                padding: '6px 8px',
                fontSize: '9.5px',
                lineHeight: '1.35',
                whiteSpace: 'pre-wrap',
                boxSizing: 'border-box',
              }}
            >
              {estudiante.relacionCompaneros}
            </div>
          </div>
        </div>

        {/* Page 1 Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '9.5px',
            color: '#1f2937',
            paddingTop: '6px',
          }}
        >
          <span style={{ fontSize: '7.5px', color: '#6b7280' }}>
            {settings.institucionEducativa ? `${settings.institucionEducativa}` : ''}
          </span>
          <span style={{ fontWeight: 500 }}>{page1Footer}</span>
        </div>
      </section>

      {/* ==================== PAGE 2 (flows naturally if text is very long) ==================== */}
      <section
        className={`ficha-sheet ficha-sheet-flow ${sheetExtraClass}`}
        style={isCompact ? { padding: '8.5mm 12mm 8mm 12mm' } : undefined}
      >
        <div>
          <OfficialHeader settings={settings} />

          {/* IV. ESTUDIANTE Y APRENDIZAJE */}
          <div
            style={{
              fontSize: isCompact ? '10.5px' : '11.5px',
              fontWeight: 700,
              marginBottom: isCompact ? '3px' : '6px',
              marginTop: isCompact ? '2px' : '6px',
              paddingLeft: '14px',
            }}
          >
            IV.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ESTUDIANTE Y APRENDIZAJE
          </div>

          <div
            style={{
              fontSize: isCompact ? '9px' : '10.3px',
              marginBottom: isCompact ? '3px' : '4px',
              paddingLeft: '14px',
            }}
          >
            Avance del estudiante en sus aprendizajes
          </div>

          <table
            style={{
              marginBottom: isCompact ? '8px' : '16px',
              fontSize: isCompact ? '7.25px' : '9px',
              tableLayout: 'fixed',
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    width: '17%',
                    padding: isCompact ? '2.5px 4px' : '4px 6px',
                    fontWeight: 700,
                    textAlign: 'center',
                    fontSize: isCompact ? '8.5px' : '9.5px',
                  }}
                >
                  Áreas
                </th>
                <th
                  colSpan={2}
                  style={{
                    width: '83%',
                    padding: isCompact ? '2.5px 4px' : '4px 6px',
                    fontWeight: 700,
                    textAlign: 'center',
                    fontSize: isCompact ? '8.5px' : '9.5px',
                  }}
                >
                  Calificación y descripción de los logros obtenidos
                </th>
              </tr>
            </thead>
            <tbody>
              {areasToRender.map(({ key, label }) => {
                const entry = aprendizaje[key] ?? { calificacion: '', descripcion: '' };
                return (
                  <tr key={key}>
                    <td
                      style={{
                        width: '17%',
                        padding: isCompact ? '3px 5px' : '5px 7px',
                        fontWeight: 600,
                        verticalAlign: 'middle',
                        fontSize: isCompact ? '8px' : '9.2px',
                        lineHeight: '1.2',
                      }}
                    >
                      {label}
                    </td>
                    <td
                      style={{
                        width: '7%',
                        padding: isCompact ? '3px 2px' : '5px 4px',
                        textAlign: 'center',
                        verticalAlign: 'middle',
                        fontWeight: 700,
                        fontSize: isCompact ? '9px' : '10.5px',
                      }}
                    >
                      {entry.calificacion}
                    </td>
                    <td
                      style={{
                        width: '76%',
                        padding: isCompact ? '3px 5px' : '5px 7px',
                        verticalAlign: 'middle',
                        lineHeight: isCompact ? '1.2' : '1.28',
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {entry.descripcion}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* V. REPORTE DE ASISTENCIA Y PUNTUALIDAD */}
          <div className="ficha-keep-together">
            <div
              style={{
                fontSize: isCompact ? '10.5px' : '11.5px',
                fontWeight: 700,
                marginBottom: isCompact ? '4px' : '8px',
                paddingLeft: '14px',
              }}
            >
              V.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;REPORTE DE ASISTENCIA Y PUNTUALIDAD
            </div>

            <table
              style={{
                marginBottom: isCompact ? '8px' : '16px',
                fontSize: isCompact ? '8.5px' : '9.5px',
                tableLayout: 'fixed',
              }}
            >
              <thead>
                <tr>
                  <th
                    rowSpan={2}
                    style={{
                      width: '26%',
                      padding: isCompact ? '2.5px 4px' : '4px 5px',
                      fontWeight: 700,
                      textAlign: 'center',
                      verticalAlign: 'middle',
                    }}
                  >
                    ÍTEMS
                  </th>
                  <th
                    colSpan={3}
                    style={{
                      width: '43%',
                      padding: isCompact ? '2px 4px' : '3px 5px',
                      fontWeight: 700,
                      textAlign: 'center',
                    }}
                  >
                    Alternativas
                  </th>
                  <th
                    rowSpan={2}
                    style={{
                      width: '31%',
                      padding: isCompact ? '2.5px 4px' : '4px 5px',
                      fontWeight: 700,
                      textAlign: 'center',
                      verticalAlign: 'middle',
                    }}
                  >
                    Describa brevemente
                  </th>
                </tr>
                <tr>
                  <th style={{ width: '13%', padding: '2px 3px', fontWeight: 700, textAlign: 'center', fontSize: isCompact ? '8px' : '9px' }}>
                    Siempre
                  </th>
                  <th style={{ width: '16.5%', padding: '2px 3px', fontWeight: 700, textAlign: 'center', fontSize: isCompact ? '8px' : '9px' }}>
                    Ocasionalmente
                  </th>
                  <th style={{ width: '13.5%', padding: '2px 3px', fontWeight: 700, textAlign: 'center', fontSize: isCompact ? '8px' : '9px' }}>
                    Casi Nunca
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: isCompact ? '3.5px 5px' : '5px 6px', lineHeight: '1.2' }}>
                    El estudiante asiste a la escuela regularmente.
                  </td>
                  <MatrixCheckCell selected={asistencia.asisteRegularmente === 'siempre'} style={settings.markStyle} />
                  <MatrixCheckCell selected={asistencia.asisteRegularmente === 'ocasionalmente'} style={settings.markStyle} />
                  <MatrixCheckCell selected={asistencia.asisteRegularmente === 'casi_nunca'} style={settings.markStyle} />
                  <td style={{ padding: isCompact ? '3.5px 5px' : '5px 6px', fontSize: isCompact ? '8px' : '8.8px', lineHeight: '1.2', whiteSpace: 'pre-wrap' }}>
                    {asistencia.asisteRegularmenteDesc}
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: isCompact ? '3.5px 5px' : '5px 6px', lineHeight: '1.2' }}>
                    El estudiante llega a la escuela puntualmente.
                  </td>
                  <MatrixCheckCell selected={asistencia.llegaPuntualmente === 'siempre'} style={settings.markStyle} />
                  <MatrixCheckCell selected={asistencia.llegaPuntualmente === 'ocasionalmente'} style={settings.markStyle} />
                  <MatrixCheckCell selected={asistencia.llegaPuntualmente === 'casi_nunca'} style={settings.markStyle} />
                  <td style={{ padding: isCompact ? '3.5px 5px' : '5px 6px', fontSize: isCompact ? '8px' : '8.8px', lineHeight: '1.2', whiteSpace: 'pre-wrap' }}>
                    {asistencia.llegaPuntualmenteDesc}
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: isCompact ? '3.5px 5px' : '5px 6px', lineHeight: '1.2' }}>
                    Cuando el estudiante falta o llega tarde justifica su tardanza o inasistencias.
                  </td>
                  <MatrixCheckCell selected={asistencia.justificaFaltas === 'siempre'} style={settings.markStyle} />
                  <MatrixCheckCell selected={asistencia.justificaFaltas === 'ocasionalmente'} style={settings.markStyle} />
                  <MatrixCheckCell selected={asistencia.justificaFaltas === 'casi_nunca'} style={settings.markStyle} />
                  <td style={{ padding: isCompact ? '3.5px 5px' : '5px 6px', fontSize: isCompact ? '8px' : '8.8px', lineHeight: '1.2', whiteSpace: 'pre-wrap' }}>
                    {asistencia.justificaFaltasDesc}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* VI. NOTA DE CONDUCTA */}
          <div className="ficha-keep-together">
            <div
              style={{
                fontSize: isCompact ? '10.5px' : '11.5px',
                fontWeight: 700,
                marginBottom: isCompact ? '4px' : '8px',
                paddingLeft: '14px',
              }}
            >
              VI.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;NOTA DE CONDUCTA
            </div>

            <table
              style={{
                marginBottom: isCompact ? '8px' : '16px',
                fontSize: isCompact ? '8.5px' : '9.5px',
                tableLayout: 'fixed',
              }}
            >
              <thead>
                <tr>
                  <th style={{ width: '18%', padding: isCompact ? '2.5px 5px' : '4px 6px', fontWeight: 700, textAlign: 'center' }}>
                    Nota obtenida
                  </th>
                  <th style={{ width: '82%', padding: isCompact ? '2.5px 5px' : '4px 6px', fontWeight: 700, textAlign: 'center' }}>
                    Descripción
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    style={{
                      textAlign: 'center',
                      verticalAlign: 'middle',
                      fontSize: isCompact ? '13px' : '15px',
                      fontWeight: 700,
                      height: isCompact ? '32px' : '42px',
                      padding: '4px',
                    }}
                  >
                    {conducta.nota}
                  </td>
                  <td
                    style={{
                      padding: isCompact ? '4px 6px' : '6px 8px',
                      verticalAlign: 'middle',
                      lineHeight: '1.26',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {conducta.descripcion}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* VII. BARRERAS Y APOYOS EDUCATIVOS */}
          <div className="ficha-keep-together">
            <div
              style={{
                fontSize: isCompact ? '10.5px' : '11.5px',
                fontWeight: 700,
                marginBottom: isCompact ? '4px' : '8px',
                paddingLeft: '14px',
              }}
            >
              VII.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;BARRERAS Y APOYOS EDUCATIVOS
            </div>

            <div style={{ marginBottom: isCompact ? '6px' : '10px' }}>
              <div style={{ fontSize: isCompact ? '9px' : '10px', marginBottom: '2px', color: '#111' }}>
                Barrera educativa que enfrenta el estudiante{' '}
                <span style={{ fontStyle: 'italic' }}>(describir)</span>
              </div>
              <div
                style={{
                  border: '0.9px solid #111111',
                  minHeight: isCompact ? '28px' : '48px',
                  padding: isCompact ? '4px 7px' : '6px 8px',
                  fontSize: isCompact ? '8.5px' : '9.5px',
                  lineHeight: '1.28',
                  whiteSpace: 'pre-wrap',
                  boxSizing: 'border-box',
                }}
              >
                {barrerasYApoyos.barrera}
              </div>
            </div>

            <div style={{ marginBottom: isCompact ? '8px' : '14px' }}>
              <div style={{ fontSize: isCompact ? '9px' : '10px', marginBottom: '2px', color: '#111' }}>
                Apoyo educativo que requiere el estudiante{' '}
                <span style={{ fontStyle: 'italic' }}>(describir)</span>
              </div>
              <div
                style={{
                  border: '0.9px solid #111111',
                  minHeight: isCompact ? '28px' : '48px',
                  padding: isCompact ? '4px 7px' : '6px 8px',
                  fontSize: isCompact ? '8.5px' : '9.5px',
                  lineHeight: '1.28',
                  whiteSpace: 'pre-wrap',
                  boxSizing: 'border-box',
                }}
              >
                {barrerasYApoyos.apoyo}
              </div>
            </div>
          </div>

          {/* VIII. RECOMENDACIONES PARA EL NUEVO GRADO */}
          <div className="ficha-keep-together">
            <div
              style={{
                fontSize: isCompact ? '10.5px' : '11.5px',
                fontWeight: 700,
                marginBottom: isCompact ? '3px' : '6px',
                paddingLeft: '14px',
              }}
            >
              VIII.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;RECOMENDACIONES PARA EL NUEVO GRADO
            </div>

            <div
              style={{
                border: '0.9px solid #111111',
                minHeight: isCompact ? '32px' : '56px',
                padding: isCompact ? '4px 7px' : '6px 8px',
                fontSize: isCompact ? '8.5px' : '9.5px',
                lineHeight: '1.28',
                whiteSpace: 'pre-wrap',
                boxSizing: 'border-box',
              }}
            >
              {recomendaciones}
            </div>
          </div>
        </div>

        {/* Page 2 Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '9px',
            color: '#1f2937',
            paddingTop: '4px',
          }}
        >
          <span style={{ fontSize: '7.5px', color: '#6b7280' }}>
            {datosGenerales.nombresApellidos ? `Estudiante: ${datosGenerales.nombresApellidos}` : ''}
          </span>
          <span style={{ fontWeight: 500 }}>{page2Footer}</span>
        </div>
      </section>
    </div>
  );

  if (previewScale === 1 && !withShadow) {
    return sheets;
  }

  const sheetWidthPx = 793.7; // 210mm at 96dpi
  const sheetHeightPx = 1122.5; // 297mm at 96dpi
  const gapPx = 24;
  const totalUnscaledHeight = sheetHeightPx * 2 + gapPx;

  return (
    <div
      style={{
        width: `${Math.ceil(sheetWidthPx * previewScale)}px`,
        minHeight: `${Math.ceil(totalUnscaledHeight * previewScale)}px`,
        position: 'relative',
      }}
    >
      <div
        style={{
          width: `${sheetWidthPx}px`,
          transform: `scale(${previewScale})`,
          transformOrigin: 'top left',
          display: 'flex',
          flexDirection: 'column',
          gap: `${gapPx}px`,
          position: 'relative',
        }}
      >
        {sheets}
      </div>
    </div>
  );
};
