/* Latin prayer texts shown by the English | Latin toggle */
// ===== Latin texts (shown when the prayer sheet is switched to Latin) =====
// Pater Noster and Ave Maria are the traditional Latin texts, and so are the words of Our Lord
// quoted from the Gospels (Vulgate). Everything else is a Latin rendering of the English above.
const PRAYERS_LA = {
  ourFather:
    'Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.',
  hailMary:
    'Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.',
  one: {
    sheetTitle: 'Quindecim Orationes Sanctae Birgittae',
    introTitle: 'Sancta Birgitta et quinque milia quadringenti septuaginta quinque ictus',
    intro: [
      'Sancta Birgitta diu oravit ut sciret quot ictus Dominus noster in terribili sua Passione passus esset. Patientiam eius remunerans, quadam die ei apparuit et dixit:',
      '«Quinque milia quadringentos septuaginta quinque ictus in Corpore meo accepi. Si eos aliquo modo honorare vis, recita quindecim Pater Noster et quindecim Ave Maria cum orationibus sequentibus, quas ipse te docebo, per annum integrum. Anno expleto, singula Vulnera mea honoraveris.»',
    ],
    opening: null,
    rubric: 'Pater Noster – Ave Maria',
    prayers: [
      {
        title: 'Prima Oratio – Cena Domini',
        text: [
          'O Iesu Christe, aeterna dulcedo te amantium, iubilus excedens omne gaudium et omne desiderium, salus et spes omnium peccatorum, qui testatus es nullum tibi maius esse desiderium quam esse inter homines, etiam naturam humanam in plenitudine temporis propter amorem hominum assumens, recordare omnium dolorum quos ab instanti conceptionis tuae, et praesertim in Passione tua, pertulisti, sicut ab aeterno in consilio divino decretum et ordinatum erat.',
          'Memento, Domine, quod in Cena cum discipulis tuis, pedibus eorum lotis, sacratissimum Corpus et Sanguinem tuum eis dedisti, et dum eos dulciter consolabaris, futuram Passionem tuam eis praedixisti.',
          'Memento tristitiae et amaritudinis quam in anima tua expertus es, sicut ipse testatus es dicens: «Tristis est anima mea usque ad mortem.»',
          'Memento omnis timoris, angustiae et doloris quos in delicato Corpore tuo ante tormentum crucifixionis passus es, quando, postquam ter orasti, sudore sanguineo perfusus, a Iuda discipulo tuo traditus es, a populo gentis quam elegeras et exaltaveras comprehensus, a falsis testibus accusatus, a tribus iudicibus iniuste iudicatus in flore iuventutis tuae et tempore sollemni Paschali.',
          'Memento quod vestimentis tuis spoliatus es et veste derisionis indutus; quod Facies et Oculi tui velati sunt, quod colaphis caesus es, spinis coronatus, arundine in Manibus tuis posita, quod ictibus contritus et opprobriis atque contumeliis obrutus es.',
          'In memoriam omnium horum dolorum et passionum quas ante Passionem tuam in Cruce sustinuisti, concede mihi ante mortem meam veram contritionem, sinceram et integram confessionem, dignam satisfactionem et omnium peccatorum meorum remissionem. Amen.',
        ],
      },
      {
        title: 'Secunda Oratio – Leones Furentes',
        text: [
          'O Iesu, vera libertas angelorum, paradisus deliciarum, memento horroris et tristitiae quam sustinuisti quando inimici tui, sicut leones furentes, te circumdederunt, et milibus iniuriarum, sputorum, alaparum, lacerationum aliarumque inauditarum crudelitatum ad libitum te cruciaverunt. Intuitu horum tormentorum et verborum contumeliosorum, obsecro te, o Salvator meus, ut me ab omnibus inimicis meis, visibilibus et invisibilibus, liberes et sub protectione tua ad perfectionem salutis aeternae perducas. Amen.',
        ],
      },
      {
        title: 'Tertia Oratio – Clavorum Affixio',
        text: [
          'O Iesu, Creator caeli et terrae, quem nulla res comprehendere aut terminare potest, qui omnia amabili potestate tua complecteris et contines, memento acerbissimi doloris quem passus es quando Iudaei sacras Manus et Pedes tuos ad Crucem ictu post ictum magnis et obtusis clavis affixerunt, et te non satis miserabilem ad rabiem suam explendam invenientes, Vulnera tua dilataverunt, dolorem dolori addiderunt, et inenarrabili crudelitate Corpus tuum in Cruce extenderunt, undique traxerunt, et ita Membra tua dissolverunt.',
          'Obsecro te, o Iesu, per memoriam huius amantissimae passionis Crucis, ut mihi gratiam concedas te timendi et te amandi. Amen.',
        ],
      },
      {
        title: 'Quarta Oratio – «Pater, Dimitte Illis»',
        text: [
          'O Iesu, caelestis medice, in Cruce exaltate ut vulnera nostra tuis sanares, memento livorum quos passus es et debilitatis omnium Membrorum tuorum, quae tantopere distenta sunt ut numquam fuerit dolor similis tuo. A vertice Capitis usque ad plantas Pedum nullus erat locus in Corpore tuo qui non cruciaretur; et tamen, omnium dolorum tuorum oblitus, non cessasti Patrem tuum caelestem pro inimicis tuis orare, dicens: «Pater, dimitte illis, non enim sciunt quid faciunt.»',
          'Per hanc magnam misericordiam, et in memoriam huius doloris, concede ut recordatio amarissimae Passionis tuae perfectam in nobis contritionem et omnium peccatorum nostrorum remissionem efficiat. Amen.',
        ],
      },
      {
        title: 'Quinta Oratio – Bonus Latro',
        text: [
          'O Iesu, speculum claritatis aeternae, memento tristitiae quam expertus es quando, in lumine Divinitatis tuae praedestinationem eorum contemplans qui meritis sacrae Passionis tuae salvandi erant, simul vidisti magnam multitudinem reproborum propter peccata sua damnandorum, et de illis desperatis, perditis et infelicibus peccatoribus amare conquestus es.',
          'Per abyssum compassionis et misericordiae, et praesertim per bonitatem quam bono latroni ostendisti cum ei dixisti: «Hodie mecum eris in paradiso», obsecro te, o dulcis Iesu, ut in hora mortis meae mihi misericordiam praestes. Amen.',
        ],
      },
      {
        title: 'Sexta Oratio – Mater iuxta Crucem',
        text: [
          'O Iesu, rex amabilis et omnino desiderabilis, memento doloris quem passus es quando nudus et sicut vulgaris maleficus Cruci affixus et in ea elevatus es, quando omnes cognati et amici te dereliquerunt, praeter dilectam Matrem tuam, quae in agonia tua tibi proxima mansit, et quam fideli discipulo tuo commendasti cum Mariae dixisti: «Mulier, ecce filius tuus», et sancto Ioanni: «Ecce mater tua.»',
          'Obsecro te, o Salvator meus, per gladium doloris qui animam sanctae Matris tuae pertransivit, ut mei miserearis in omnibus afflictionibus et tribulationibus meis, tam corporalibus quam spiritualibus, et mihi in omnibus probationibus meis assistas, praesertim in hora mortis meae. Amen.',
        ],
      },
      {
        title: 'Septima Oratio – «Sitio»',
        text: [
          'O Iesu, fons inexhauste pietatis, qui profundo amoris affectu de Cruce dixisti: «Sitio», siti salutis generis humani laborasti. Obsecro te, o Salvator meus, ut in cordibus nostris desiderium accendas ad perfectionem in omnibus actibus nostris tendendi, et in nobis concupiscentiam carnis et ardorem desideriorum mundanorum exstinguas. Amen.',
        ],
      },
      {
        title: 'Octava Oratio – Acetum et Fel',
        text: [
          'O Iesu, dulcedo cordium, deliciae spiritus, per amaritudinem aceti et fellis quod in Cruce propter amorem nostri gustasti, concede nobis gratiam pretiosum Corpus et Sanguinem tuum digne suscipiendi in vita nostra et in hora mortis nostrae, ut animabus nostris in remedium et consolationem sint. Amen.',
        ],
      },
      {
        title: 'Nona Oratio – «Deus Meus, Deus Meus...»',
        text: [
          'O Iesu, regalis virtus, iubilus mentis, recordare doloris quem sustinuisti quando, in mari amaritudinis appropinquante morte demersus, a Iudaeis illusus et contumeliis affectus, voce magna clamasti te a Patre tuo derelictum esse, dicens: «Deus meus, Deus meus, ut quid dereliquisti me?»',
          'Per hanc angustiam, obsecro te, o Salvator meus, ne me derelinquas in terroribus et doloribus mortis meae. Amen.',
        ],
      },
      {
        title: 'Decima Oratio – A Capite usque ad Pedes',
        text: [
          'O Iesu, qui es principium et finis omnium rerum, vita et virtus, memento quod propter nos in abyssum dolorum demersus es, a planta Pedum usque ad verticem Capitis. Intuitu magnitudinis Vulnerum tuorum, doce me per purum amorem mandata tua servare, quorum via lata et facilis est te amantibus. Amen.',
        ],
      },
      {
        title: 'Undecima Oratio – In Vulneribus Absconditus',
        text: [
          'O Iesu, profundissima abyssus misericordiae, obsecro te, in memoriam Vulnerum tuorum quae usque ad medullam Ossium tuorum et ad intima tui penetraverunt, ut me miserum peccatorem, offensis meis obrutum, a peccato retrahas et a Facie tua, contra me iuste irata, abscondas; absconde me in Vulneribus tuis, donec ira et iusta indignatio tua pertranseat. Amen.',
        ],
      },
      {
        title: 'Duodecima Oratio – Speculum Veritatis',
        text: [
          'O Iesu, speculum veritatis, signum unitatis, vinculum caritatis, memento multitudinis vulnerum quibus a capite usque ad pedes opertus fuisti, laceratus et adorabilis Sanguinis tui effusione rubricatus. O magnum et universalem dolorem quem in virginea carne tua propter amorem nostri passus es! Dulcissime Iesu, quid est quod pro nobis facere potuisti et non fecisti? Renovetur in anima mea fructus passionum tuarum per fidelem recordationem Passionis tuae, et crescat in corde meo amor tuus de die in diem, donec te in aeternitate videam, qui es thesaurus omnis veri boni et omnis gaudii; quod mihi, o dulcissime Iesu, in caelo concedas obsecro. Amen.',
        ],
      },
      {
        title: 'Tertia Decima Oratio – «Consummatum Est»',
        text: [
          'O Iesu, leo fortissime, rex immortalis et invictissime, memento doloris quem sustinuisti quando, omnibus viribus tuis tam animi quam corporis penitus exhaustis, inclinato Capite dixisti: «Consummatum est.»',
          'Per hanc angustiam et dolorem, obsecro te, Domine Iesu, ut mei miserearis in hora mortis meae, quando mens mea valde turbabitur et anima mea angustiabitur. Amen.',
        ],
      },
      {
        title: 'Quarta Decima Oratio – «In Manus Tuas»',
        text: [
          'O Iesu, unigenite Patris, splendor et figura substantiae eius, memento simplicis et humilis commendationis qua animam tuam Patri aeterno commendasti, dicens: «Pater, in manus tuas commendo spiritum meum.» Et lacerato Corpore tuo, fracto Corde tuo, et visceribus misericordiae tuae ad nos redimendos apertis, exspirasti. Per hanc pretiosam mortem, obsecro te, o rex sanctorum, conforta me et adiuva me ad resistendum diabolo, carni et mundo, ut mundo mortuus tibi soli vivam. Obsecro te ut in hora mortis meae me suscipias, peregrinum et exsulem ad te redeuntem. Amen.',
        ],
      },
      {
        title: 'Quinta Decima Oratio – Vitis Vera',
        text: [
          'O Iesu, vitis vera et fecunda, memento abundantis effusionis Sanguinis quem tam largiter de sacro Corpore tuo effudisti, sicut sucum uvae in torculari.',
          'De Latere tuo, a milite lancea perforato, sanguis et aqua exierunt, donec in Corpore tuo ne una quidem gutta remaneret; et denique, sicut fasciculus myrrhae in summitatem Crucis elevatus, delicata Caro tua consumpta est, ipsa Substantia Corporis tui exaruit, et Medulla Ossium tuorum aruit.',
          'Per hanc amaram Passionem et per effusionem pretiosi Sanguinis tui, obsecro te, o dulcis Iesu, ut animam meam suscipias cum in agonia mortis fuero. Amen.',
        ],
      },
    ],
    closingTitle: 'Conclusio',
    closing: [
      'O dulcis Iesu, vulnera cor meum, ut lacrimae paenitentiae et amoris sint mihi panis die ac nocte; convertar totus ad te, sit cor meum perpetua habitatio tua, sit conversatio mea tibi placita, et finis vitae meae ita laudabilis sit ut caelum merear, ibique cum sanctis tuis te in aeternum laudem.',
    ],
    promisesTitle: 'Promissiones',
    promisesIntro:
      'Dominus noster has promissiones fecit cuicumque quindecim Orationes S. Birgittae per annum integrum recitaverit:',
    promises: [
      'Quindecim animas de stirpe eius e Purgatorio liberabo.',
      'Quindecim animae de stirpe eius in gratia confirmabuntur et conservabuntur.',
      'Quindecim peccatores de stirpe eius convertentur.',
      'Quicumque has Orationes recitaverit, ad primum gradum perfectionis perveniet.',
      'Quindecim diebus ante mortem eius dabo ei pretiosum Corpus meum, ut aeternam famem effugiat; dabo ei pretiosum Sanguinem meum bibendum, ne in aeternum sitiat.',
      'Quindecim diebus ante mortem suam profundam contritionem omnium peccatorum suorum sentiet et perfectam eorum cognitionem habebit.',
      'Ponam ante eum signum victricis Crucis meae in auxilium et defensionem contra impetus inimicorum eius.',
      'Ante mortem eius veniam cum carissima et dilecta Matre mea.',
      'Animam eius benigne suscipiam et in gaudia aeterna perducam.',
      'Et cum eam illuc perduxero, dabo ei singularem haustum e fonte Deitatis meae, quod non faciam iis qui Orationes meas non recitaverint.',
      'Sciatur quod quicumque per triginta annos in statu peccati mortalis vixerit, sed has Orationes devote recitaverit aut recitandi intentionem habuerit, Dominus ei omnia peccata eius dimittet.',
      'Protegam eum a gravibus tentationibus.',
      'Quinque sensus eius conservabo et custodiam.',
      'Praeservabo eum a morte subitanea.',
      'Anima eius a morte aeterna liberabitur.',
      'Omnia quae a Deo et a Beata Virgine petierit, obtinebit.',
      'Si per totam vitam suam secundum propriam voluntatem vixerit et postridie moriturus sit, vita eius prolongabitur.',
      'Quotiescumque has Orationes recitaverit, centum dierum indulgentiam lucratur.',
      'Certus est se supremo Angelorum choro adiungendum esse.',
      'Quicumque has Orationes alium docuerit, continuum gaudium et meritum habebit, quod in aeternum permanebit.',
      'Ubi hae orationes dicuntur aut in futurum dicentur, ibi Deus cum gratia sua adest.',
    ],
    promisesNote: null,
  },
  twelve: {
    sheetTitle: 'Septem Orationes Sanctae Birgittae',
    introTitle: 'Septem orationes per duodecim annos',
    intro: [
      'Orationes in honorem septem vicium quibus Iesus pretiosum Sanguinem suum pro nobis effudit, a Beata Virgine Sanctae Birgittae revelatae et a Clemente Papa XII approbatae.',
    ],
    openingTitle: 'Oratio initialis',
    opening: [
      'O Iesu, nunc volo Orationem Dominicam septies orare in unione cum amore quo hanc orationem in Corde tuo sanctificasti. Accipe eam de labiis meis in divinum Cor tuum. Emenda et perfice eam tantopere, ut tantum honoris et gaudii Trinitati afferat quantum tu ei hac oratione in terra tribuisti. Effundantur haec super sanctam Humanitatem tuam in glorificationem dolorosorum Vulnerum tuorum et pretiosi Sanguinis quem ex eis effudisti.',
    ],
    rubric: 'Ora semel Pater Noster, semel Ave Maria, deinde:',
    prayers: [
      {
        title: 'Prima Oratio – Circumcisio',
        text: [
          'Pater aeterne, per immaculatas manus Mariae et divinum Cor Iesu, offero tibi prima vulnera, primos dolores et primam Sanguinis effusionem in expiationem peccatorum iuventutis meae et totius generis humani, in praesidium contra primum peccatum mortale, praesertim inter cognatos meos. Amen.',
        ],
      },
      {
        title: 'Secunda Oratio – Agonia in Monte Oliveti',
        text: [
          'Pater aeterne, per immaculatas manus Mariae et divinum Cor Iesu, offero tibi terribilem passionem Cordis Iesu in Monte Oliveti et singulas guttas sanguinei sudoris eius in expiationem peccatorum cordis mei et totius generis humani, in praesidium contra talia peccata et ad divinum fraternumque amorem propagandum. Amen.',
        ],
      },
      {
        title: 'Tertia Oratio – Flagellatio',
        text: [
          'Pater aeterne, per immaculatas manus Mariae et divinum Cor Iesu, offero tibi multa milia Vulnerum, atroces Dolores et pretiosum Sanguinem Flagellationis in expiationem peccatorum carnis meae et totius generis humani, in praesidium contra talia peccata et ad innocentiam conservandam, praesertim inter cognatos meos. Amen.',
        ],
      },
      {
        title: 'Quarta Oratio – Coronatio Spinis',
        text: [
          'Pater aeterne, per immaculatas manus Mariae et divinum Cor Iesu, offero tibi Vulnera, Dolores et pretiosum Sanguinem sacri Capitis Iesu ex Coronatione spinea in expiationem peccatorum spiritus mei et totius generis humani, in praesidium contra talia peccata et ad regnum Christi hic in terra propagandum. Amen.',
        ],
      },
      {
        title: 'Quinta Oratio – Baiulatio Crucis',
        text: [
          'Pater aeterne, per immaculatas manus Mariae et divinum Cor Iesu, offero tibi Passiones in via Crucis, praesertim sanctum Vulnus Umeri eius eiusque pretiosum Sanguinem, in expiationem rebellionis meae et totius generis humani contra Crucem, omnis murmurationis contra sanctas dispositiones tuas omniumque aliorum peccatorum linguae, in praesidium contra talia peccata et ad verum Crucis amorem. Amen.',
        ],
      },
      {
        title: 'Sexta Oratio – Crucifixio',
        text: [
          'Pater aeterne, per immaculatas manus Mariae et divinum Cor Iesu, offero tibi Filium tuum in Cruce, eius Clavorum affixionem et Elevationem, eius Vulnera in Manibus et Pedibus et tres rivos pretiosi Sanguinis eius qui ex his pro nobis profluxerunt, eius extrema corporis et animae tormenta, pretiosam eius Mortem eiusque incruentam renovationem in omnibus sanctis Missis in terra, in expiationem omnium vulnerum contra vota et regulas in Ordinibus religiosis, in reparationem peccatorum meorum et totius mundi, pro infirmis et morientibus, pro omnibus sanctis sacerdotibus et laicis, pro intentionibus Summi Pontificis ad restaurationem familiarum christianarum, ad fidem roborandam, pro patria nostra et unitate omnium gentium in Christo eiusque Ecclesia, necnon pro Diaspora. Amen.',
        ],
      },
      {
        title: 'Septima Oratio – Apertio Lateris Iesu',
        text: [
          'Pater aeterne, accipe ut dignum, pro necessitatibus sanctae Ecclesiae et in expiationem peccatorum totius generis humani, pretiosum Sanguinem et Aquam quae ex Vulnere divini Cordis Iesu profluxerunt. Esto nobis propitius et misericors.',
          'Sanguis Christi, ultimum pretiosum sacri Cordis eius contentum, ablue me ab omni culpa peccati mei et aliorum!',
          'Aqua lateris Christi, munda me ab omnibus poenis peccati et exstingue flammas Purgatorii mihi et omnibus animabus in Purgatorio detentis. Amen.',
        ],
      },
    ],
    closingTitle: null,
    closing: null,
    promisesTitle: 'Magnificae promissiones orationum duodecim annorum',
    promisesIntro: null,
    promises: [
      'Anima quae eas oraverit nullum Purgatorium patietur.',
      'Anima quae eas oraverit inter Martyres recipietur, ac si sanguinem suum pro fide effudisset.',
      'Anima quae eas oraverit tres alios eligere potest, quos Iesus deinde in statu gratiae conservabit, ut sancti fieri possint.',
      'Nemo in quattuor generationibus subsequentibus animae quae eas oraverit peribit.',
      'Anima quae eas oraverit mortis suae uno mense ante conscia fiet.',
    ],
    promisesNote:
      'Si anima has orationes orans moriatur antequam integri duodecim anni orationum expleti sint, Dominus eas accipiet ac si integre oratae essent, quia intentio animae erat eas ut praescriptum est perficere. Si dies unus aut pauci ob iustam causam omissi sint, postea suppleri possunt, prima animae opportunitate.',
  },
};
