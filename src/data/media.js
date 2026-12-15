import teamWide from '../media/team-1920.jpg'
import teamSmall from '../media/team-960.jpg'
import clubPoster from '../media/club-poster.jpg'
import teamApplause from '../media/team-applause.jpg'
import teamApplauseRetouched from '../media/team-applause-retouched.webp'
import teamStage from '../media/team-stage.jpg'
import teamStageWide from '../media/team-stage-wide.jpg'
import teamStadium from '../media/team-stadium.jpg'
import teamMountains from '../media/team-mountains.jpg'
import stageCloseup from '../media/easygo-presentation.jpg'
import stadiumAlternate from '../media/team-stadium-alt.webp'
import mountainsAlternate from '../media/team-mountains-alt.webp'

// Club photographs: publication approved by the owner.
// Copies only; frozen originals remain untouched. No AI retouching.
export const media = {
  team: { src: teamWide, srcSet: `${teamSmall} 960w, ${teamWide} 1920w`, alt: 'Команда Enactus EC с флагом Enactus и табличкой Инженерного колледжа', width: 1920, height: 1280 },
  clubPoster: { src: clubPoster, alt: 'Клубный постер «Мы — команда Enactus EC» с тремя участниками', width: 708, height: 944 },
  teamApplause: { src: teamApplause, alt: 'Участники аплодируют в зале', width: 2560, height: 1708 },
}

export const homeHeroPhoto = {
  ...media.teamApplause,
  src: teamApplauseRetouched,
  width: 1535,
  height: 1024,
}

const stagePhoto = {
  src: teamStage, width: 1024, height: 683,
  alt: 'Команда представляет EasyGO на фоне экрана с приложением',
}

export const partnershipPhoto = {
  ...stagePhoto,
  srcSet: `${teamStage} 1024w, ${teamStageWide} 2560w`,
  caption: 'Презентация EasyGO!',
}

export const teamLifePhotos = [
  { ...stagePhoto, caption: 'На сцене' },
  { src: teamStadium, width: 1024, height: 768, caption: 'На трибунах', alt: 'Болельщики держат флаг Кыргызстана на трибуне стадиона' },
  { src: teamMountains, width: 1024, height: 768, caption: 'В горах', alt: 'Участники с флагами Кыргызстана и Enactus у горного склона' },
]

export const teamLifeAlternates = [
  { src: stageCloseup, width: 2560, height: 1708, alt: 'Выступающий с микрофоном на презентации EasyGO' },
  { src: stadiumAlternate, width: 1024, height: 768, alt: 'Группа с флагом Кыргызстана у футбольного поля' },
  { src: mountainsAlternate, width: 1024, height: 768, alt: 'Групповое селфи на фоне зелёного склона' },
]

export const featuredReel = {
  title: 'Enactus EC на Pre-EXPO',
  url: 'https://www.instagram.com/enactus_ec/reel/Dgw5g7IvWDc/',
  duration: '0:37',
  cover: media.team,
}
