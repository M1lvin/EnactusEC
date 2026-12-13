import teamWide from '../media/team-1920.jpg'
import teamSmall from '../media/team-960.jpg'
import clubPoster from '../media/club-poster.jpg'
import teamApplause from '../media/team-applause.jpg'
import teamStage from '../media/team-stage.jpg'
import teamStadium from '../media/team-stadium.jpg'
import teamMountains from '../media/team-mountains.jpg'

// Club photographs: publication approved by the owner.
// Copies only; frozen originals remain untouched. No AI retouching.
export const media = {
  team: { src: teamWide, srcSet: `${teamSmall} 960w, ${teamWide} 1920w`, alt: 'Команда Enactus EC с флагом Enactus и табличкой Инженерного колледжа', width: 1920, height: 1280 },
  clubPoster: { src: clubPoster, alt: 'Клубный постер «Мы — команда Enactus EC» с тремя участниками', width: 708, height: 944 },
  teamApplause: { src: teamApplause, alt: 'Участники аплодируют в зале', width: 2560, height: 1708 },
}

export const teamLifePhotos = [
  { src: teamStage, width: 1024, height: 683, caption: 'На сцене', alt: 'Команда представляет EasyGO на фоне экрана с приложением' },
  { src: teamStadium, width: 1024, height: 768, caption: 'На трибунах', alt: 'Болельщики держат флаг Кыргызстана на трибуне стадиона' },
  { src: teamMountains, width: 1024, height: 768, caption: 'В горах', alt: 'Участники с флагами Кыргызстана и Enactus у горного склона' },
]
