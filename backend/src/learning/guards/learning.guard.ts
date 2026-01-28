import { Injectable, CanActivate, ExecutionContext, BadRequestException } from '@nestjs/common';

@Injectable()
export class LearningGuard implements CanActivate {
    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const body = request.body;

        // Validate required learning fields
        if (!body.keyLearning || body.keyLearning.trim().length === 0) {
            throw new BadRequestException(
                'Campo obrigatório: Aprendizado principal (keyLearning)'
            );
        }

        if (!body.whatToRepeat || body.whatToRepeat.trim().length === 0) {
            throw new BadRequestException(
                'Campo obrigatório: O que repetir (whatToRepeat)'
            );
        }

        if (!body.whatToAvoid || body.whatToAvoid.trim().length === 0) {
            throw new BadRequestException(
                'Campo obrigatório: O que evitar (whatToAvoid)'
            );
        }

        // CRITICAL: Validate next step is defined
        if (!body.nextStep || body.nextStep.trim().length === 0) {
            throw new BadRequestException(
                'Campo obrigatório: Próximo passo (nextStep). ' +
                'Todo aprendizado deve indicar a próxima ação a ser tomada.'
            );
        }

        // Validate result is one of the allowed values
        const allowedResults = ['VALIDATED', 'INVALIDATED', 'INCONCLUSIVE'];
        if (!body.result || !allowedResults.includes(body.result)) {
            throw new BadRequestException(
                `Resultado inválido. Valores permitidos: ${allowedResults.join(', ')}`
            );
        }

        // Validate minimum length for quality
        if (body.keyLearning.length < 20) {
            throw new BadRequestException(
                'O aprendizado principal deve ter pelo menos 20 caracteres para garantir qualidade.'
            );
        }

        if (body.nextStep.length < 15) {
            throw new BadRequestException(
                'O próximo passo deve ter pelo menos 15 caracteres e ser específico.'
            );
        }

        return true;
    }
}
